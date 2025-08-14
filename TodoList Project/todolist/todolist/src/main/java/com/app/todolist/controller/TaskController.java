package com.app.todolist.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.todolist.model.Task;
import com.app.todolist.service.TaskService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;



@RestController
@RequestMapping("/tasks")
public class TaskController {
    @Autowired
    private TaskService taskService;
    
    @Tag(name = "get", description = "GET methods of Task APIs")
    @GetMapping
    public List<Task> getTasks()
    {
        return taskService.getAllTasks();
    }

    @Tag(name = "get", description = "Retrieve one task")
    @GetMapping("/{id}")
    public Task getTask(@PathVariable Long id) {
        return taskService.getTaskById(id);
    }

    @PostMapping
    public Task createTask(@Valid @RequestBody Task task)
    {
        return taskService.saveTask(task);
    }
    
     @Operation(summary = "Update an task",
            description = "Update an existing task. The response is updated task object with id, description, and status.")
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id,@Valid @RequestBody Task task) {
      return taskService.updateTask(id, task);
    }

    @ApiResponses({
        @ApiResponse(responseCode = "200", content = {@Content(mediaType = "application/json",
                schema = @Schema(implementation = Task.class))}),
        @ApiResponse(responseCode = "404", description = "Task not found",
                content = @Content)})
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id)
    {
        taskService.deleteTask(id);
    }

   
}
