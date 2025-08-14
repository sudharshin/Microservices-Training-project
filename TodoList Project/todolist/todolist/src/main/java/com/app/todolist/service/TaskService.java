package com.app.todolist.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.todolist.exception.NotFoundException;
import com.app.todolist.repository.TaskRepository;
import com.app.todolist.model.Task;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Task not found with ID: " + id));
    }

    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, Task newTask) {
        Task task = taskRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Task not found with ID: " + id));

        newTask.setId(id);
        return taskRepository.save(newTask);
    }

    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new NotFoundException("Task not found with ID: " + id);
        }
        taskRepository.deleteById(id);
    }
}
