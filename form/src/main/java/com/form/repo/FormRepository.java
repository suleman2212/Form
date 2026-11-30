package com.form.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.form.entity.FormEntity;

public interface FormRepository extends JpaRepository<FormEntity, Long> {
}