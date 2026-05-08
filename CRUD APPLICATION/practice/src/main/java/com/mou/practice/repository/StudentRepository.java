package com.mou.practice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.mou.practice.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

}