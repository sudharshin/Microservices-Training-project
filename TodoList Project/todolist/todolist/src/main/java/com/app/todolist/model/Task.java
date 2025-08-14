package com.app.todolist.model;

import com.app.todolist.enums.Progress;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;


@Entity
@Data
public class Task {
   @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Task name cannot be blank")
    @Size(min = 3, max = 50, message = "Task name must be between 3 and 50 characters")
    @Pattern(regexp = "^[A-Za-z ]+$", message = "Task name must contain only alphabetic characters and spaces")
    private String taskName;

    @Size(max = 200, message = "Description should not exceed 200 characters")
    @Pattern(regexp = "^[A-Za-z ]+$", message = "Task name must contain only alphabetic characters and spaces")
    private String description;

    @Enumerated(EnumType.STRING)
    private Progress progress;

    
}
