package com.app.todolist.service;
import java.util.*;

import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertThrows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.MockitoAnnotations;

import com.app.todolist.enums.Progress;
import com.app.todolist.exception.NotFoundException;
import com.app.todolist.model.Task;
import com.app.todolist.repository.TaskRepository;

public class TaskServiceTest {
    
    @Mock
    private TaskRepository taskRepository;

    @InjectMocks
    private TaskService taskService;
    
    private Task task;
    @BeforeEach
    public void setUp()
    {
        MockitoAnnotations.openMocks(this);

    	task=new Task();
    	task.setTaskName("learn");
    	task.setDescription("learn 2 hrs daily");
    	task.setProgress(Progress.IN_PROGRESS);
    }

    @Test
    public void getAllTasksTest()
    {
    	List<Task> tasks=new ArrayList<>();
    	
    	Task task=new Task();
    	task.setTaskName("learn");
    	task.setDescription("learn 2 hrs daily");
    	task.setProgress(Progress.IN_PROGRESS);
    	tasks.add(task);
    	
    	when(taskRepository.findAll()).thenReturn(tasks);
    	List<Task> response=taskService.getAllTasks();
    	
    	assertEquals(1,response.size());
    	verify(taskRepository,times(1)).findAll();
    }
 
    
    @Test
    public void getTaskByIdTest()
    {
    	when(taskRepository.findById(eq(1L))).thenReturn(Optional.of(task));
    	Task response=taskService.getTaskById(1L);
    	assertEquals(task,response);
    	verify(taskRepository,times(1)).findById(1L);
    }
    
    @Test
    public void saveTaskTest()
    {
    	when(taskRepository.save(task)).thenReturn(task);
    	Task response=taskService.saveTask(task);
    	assertEquals(task,response);
    	verify(taskRepository,times(1)).save(task);
    }
    
   @Test
    public void updateTaskTest()
    {
    	when(taskRepository.findById(eq(2L))).thenReturn(Optional.of(task));
    	when(taskRepository.save(task)).thenReturn(task);
    	
    	Task response=taskService.updateTask(2L, task);
    	
    	assertEquals(task, response);
    	
    	verify(taskRepository,times(1)).findById(2L);
    	verify(taskRepository,times(1)).save(task);
    }
   
   
   @Test
   public void deleteTaskTest()
   {
	   when(taskRepository.existsById(eq(1L))).thenReturn(true);
	   doNothing().when(taskRepository).deleteById(1L);
	   
	   taskService.deleteTask(1L);
	   
	   verify(taskRepository,times(1)).existsById(1L);
	   verify(taskRepository,times(1)).deleteById(1L);
	  
   }
   
   @Test
   public void getTaskByIdExceptionTest()
   {
	   when(taskRepository.findById(1L)).thenReturn(Optional.empty());
	   
	   NotFoundException ex=assertThrows(NotFoundException.class, ()->taskService.getTaskById(1L));
	   
	   assertEquals("Task not found with ID: 1", ex.getMessage());
   }
  
   @Test
   public void updateTaskTestException()
   {
	   when(taskRepository.findById(eq(1L))).thenReturn(Optional.empty());
	   when(taskRepository.save(task)).thenReturn(task);
	   
	   NotFoundException ex=assertThrows(NotFoundException.class,()->taskService.updateTask(1L,task));
	   
	   assertEquals("Task not found with ID: 1",ex.getMessage());
   }
   
   @Test
   public void deleteTaskTestException()
   {
	   when(taskRepository.existsById(1L)).thenReturn(false);
	  
	   NotFoundException ex=assertThrows(NotFoundException.class,()->taskService.deleteTask(1L));
	   
	   assertEquals("Task not found with ID: 1",ex.getMessage());
   }
   
   
   @Test
   public void updateTaskNull()
   {
	when(taskRepository.findById(eq(2L))).thenReturn(Optional.of(task));
   	when(taskRepository.save(task)).thenReturn(null);
   	
   	Task response=taskService.updateTask(2L, task);
   	
   	assertNull(response);
   	
   	verify(taskRepository,times(1)).findById(2L);
   	verify(taskRepository,times(1)).save(task);
   }
   
}
