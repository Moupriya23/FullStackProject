package com.mou.practice.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

// import org.springframework.stereotype.Controller;
// import org.springframework.web.bind.annotation.ResponseBody;
// import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.*;

import com.mou.practice.model.Student;
import com.mou.practice.repository.StudentRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

// @Controller
// @ResponseBody

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/mou")
public class TestController {

    @RequestMapping("/test/check")
    public String sayHello() {
        System.out.println("Hiii");
        return "Hello Mou...!";
    }

    @Autowired
    private StudentRepository repo;

    @PersistenceContext
    private EntityManager entityManager;

    // POST - Add student
    @PostMapping("/addStudent")
    public String addStudent(@RequestBody Student student) {
        repo.save(student);
        return "Student " + student.getName() + " added successfully!";
    }

    // GET - Get all students
    @GetMapping("/students")
    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    // DELETE - Delete student
    @DeleteMapping("/students/{id}")
    @Transactional
    public String deleteStudent(@PathVariable int id) {
        repo.deleteById((long) id);
        // Renumber existing rows from 1
        entityManager.createNativeQuery("SET @counter = 0").executeUpdate();
        entityManager.createNativeQuery("UPDATE student SET id = (@counter := @counter + 1) ORDER BY id")
                .executeUpdate();
        entityManager.createNativeQuery("ALTER TABLE student AUTO_INCREMENT = 1").executeUpdate();
        return "Student " + id + " deleted successfully!";
    }

    // PUT - Update student
    @PutMapping("/{id}")
    public String updateUserName(@PathVariable int id, @RequestBody Student student) {
        student.setId(id);
        repo.save(student);
        return "User ID " + id + " updated with name " + student.getName();
    }
}
