package com.sriragul.studentmanagement.service;

import com.sriragul.studentmanagement.specification.StudentSpecification;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import com.sriragul.studentmanagement.dto.StudentRequestDTO;
import com.sriragul.studentmanagement.dto.StudentResponseDTO;
import com.sriragul.studentmanagement.entity.Student;
import com.sriragul.studentmanagement.exception.DuplicateEmailException;
import com.sriragul.studentmanagement.exception.StudentNotFoundException;
import com.sriragul.studentmanagement.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public StudentResponseDTO createStudent(StudentRequestDTO requestDTO) {

        Student student = new Student();

        student.setName(requestDTO.getName());
        student.setEmail(requestDTO.getEmail());
        student.setDepartment(requestDTO.getDepartment());
        student.setCgpa(requestDTO.getCgpa());

        if (studentRepository.existsByEmail(requestDTO.getEmail())) {
            throw new DuplicateEmailException(
                    "Email already exists: " + requestDTO.getEmail());
        }

        Student savedStudent = studentRepository.save(student);

        return convertToResponseDTO(savedStudent);
    }

    public List<StudentResponseDTO> getAllStudents() {

        return studentRepository.findAll()
                .stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    public StudentResponseDTO getStudentById(Long id) {

        Student student = findStudentById(id);

        return convertToResponseDTO(student);
    }

    public StudentResponseDTO updateStudent(
            Long id,
            StudentRequestDTO requestDTO) {

        Student existingStudent = findStudentById(id);

        existingStudent.setName(requestDTO.getName());
        existingStudent.setEmail(requestDTO.getEmail());
        existingStudent.setDepartment(requestDTO.getDepartment());
        existingStudent.setCgpa(requestDTO.getCgpa());

        if (studentRepository.existsByEmailAndIdNot(
                requestDTO.getEmail(),
                id)) {

            throw new DuplicateEmailException(
                    "Email already exists: " + requestDTO.getEmail());
        }

        Student updatedStudent = studentRepository.save(existingStudent);

        return convertToResponseDTO(updatedStudent);
    }

    public void deleteStudent(Long id) {

        Student student = findStudentById(id);

        studentRepository.delete(student);
    }

    private Student findStudentById(Long id) {

        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found with id: " + id));
    }

    private StudentResponseDTO convertToResponseDTO(Student student) {

        return new StudentResponseDTO(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getDepartment(),
                student.getCgpa());
    }

    public Page<StudentResponseDTO> searchStudents(
        String name,
        String department,
        Double minCgpa,
        Double maxCgpa,
        Pageable pageable) {

    Specification<Student> specification =
            StudentSpecification.hasName(name)
                    .and(StudentSpecification.hasDepartment(department))
                    .and(StudentSpecification.hasMinimumCgpa(minCgpa))
                    .and(StudentSpecification.hasMaximumCgpa(maxCgpa));

    return studentRepository
            .findBy(
                    specification,
                    query -> query.page(pageable)
            )
            .map(this::convertToResponseDTO);
}
}