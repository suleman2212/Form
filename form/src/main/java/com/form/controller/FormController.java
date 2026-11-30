package com.form.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.form.entity.FormEntity;
import com.form.repo.FormRepository;

@RestController
@RequestMapping("/form")
@CrossOrigin(origins = "http://localhost:5173") // Use 3000 if using Create React App
public class FormController {

    @Autowired
    private FormRepository formRepository;

    @PostMapping("/save")
    public FormEntity saveForm(@RequestBody FormEntity form) {
        return formRepository.save(form);
    }
}