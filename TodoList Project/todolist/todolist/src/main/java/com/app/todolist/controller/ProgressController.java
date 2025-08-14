package com.app.todolist.controller;

import com.app.todolist.enums.Progress;
import java.util.Arrays;
import java.util.stream.Collectors;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/progress")
public class ProgressController{
    @GetMapping
    public List<String> getProgressOptions()
    {
        return Arrays.stream(Progress.values())
                    .map(Enum::name)
                    .collect(Collectors.toList());
    }
}