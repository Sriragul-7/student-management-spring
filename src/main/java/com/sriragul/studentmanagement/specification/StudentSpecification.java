package com.sriragul.studentmanagement.specification;

import com.sriragul.studentmanagement.entity.Student;
import org.springframework.data.jpa.domain.Specification;

public class StudentSpecification {

    public static Specification<Student> hasName(String name) {

        return (root, query, criteriaBuilder) -> {

            if (name == null || name.isBlank()) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.like(
                    criteriaBuilder.lower(root.get("name")),
                    "%" + name.toLowerCase() + "%"
            );
        };
    }

    public static Specification<Student> hasDepartment(String department) {

        return (root, query, criteriaBuilder) -> {

            if (department == null || department.isBlank()) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.equal(
                    criteriaBuilder.lower(root.get("department")),
                    department.toLowerCase()
            );
        };
    }

    public static Specification<Student> hasMinimumCgpa(Double minCgpa) {

        return (root, query, criteriaBuilder) -> {

            if (minCgpa == null) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.greaterThanOrEqualTo(
                    root.get("cgpa"),
                    minCgpa
            );
        };
    }

    public static Specification<Student> hasMaximumCgpa(Double maxCgpa) {

        return (root, query, criteriaBuilder) -> {

            if (maxCgpa == null) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.lessThanOrEqualTo(
                    root.get("cgpa"),
                    maxCgpa
            );
        };
    }
}