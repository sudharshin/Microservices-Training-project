package com.app.todolist.controller;

import static org.junit.Assert.assertThrows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.app.todolist.enums.Progress;
import com.app.todolist.model.Task;
import com.app.todolist.service.TaskService;

public class TaskControllerTest
{
	@Mock
	TaskService taskService;
	
	@InjectMocks
	TaskController taskController;
	
	@BeforeEach
	public void setup()
	{
		MockitoAnnotations.openMocks(this);
	}
	
	@Test
	public void saveTask()
	{
		Task task=new Task();
		
		  task.setTaskName("Learn JUNIT");
		    task.setDescription("started learning");
		    task.setProgress(Progress.IN_PROGRESS);

		    Task savedTask = new Task();
		    savedTask.setId(1L);
		    savedTask.setTaskName("Learn JUNIT");
		    savedTask.setDescription("started learning");
		    savedTask.setProgress(Progress.IN_PROGRESS);
		    
		    when(taskService.saveTask(task)).thenReturn(savedTask);
		    
		    Task result=taskController.createTask(task);
		    
		    assertEquals("Learn JUNIT", result.getTaskName());
		    
		    verify(taskService,times(1)).saveTask(task);
	}
	
	 @Test
	  public void ReturnAllTask()
	  {
		  List<Task> tasks=new ArrayList<Task>();
		  
		  Task task1=new Task();
		  task1.setTaskName("Learn JUNIT");
		  task1.setDescription("started learning");
		  task1.setProgress(Progress.IN_PROGRESS);
		  
		  tasks.add(task1);
		  
		  when(taskService.getAllTasks()).thenReturn(tasks);
		  
		  List<Task> response=taskController.getTasks();
		  
		  assertEquals(1, response.size());
		  assertEquals("Learn JUNIT",response.get(0).getTaskName());
		  
		  verify(taskService,times(1)).getAllTasks();	  
	  }
	 
	 @Test
	 public void updateTask()
	 {
		 Task task=new Task();
		 task.setTaskName("learning python");
		 task.setDescription("study early morning daily");
		 task.setProgress(Progress.IN_PROGRESS);
		 
		 Task updatedTask=new Task();
		 updatedTask.setTaskName("learning python");
		 updatedTask.setDescription("study early morning daily");
		 updatedTask.setProgress(Progress.IN_PROGRESS);
		 
		 when(taskService.updateTask(eq(1L), eq(task))).thenReturn(updatedTask);
		 
		 Task response=taskController.updateTask(1L, task);
		 
		 assertEquals("learning python", response.getTaskName());
		 
		 verify(taskService,times(1)).updateTask(1L,task);
	 }
	 
	 @Test
	 public void deleteTask()
	 {
		 doNothing().when(taskService).deleteTask(eq(1L));
		 taskController.deleteTask(1L);
		 verify(taskService,times(1)).deleteTask(1L);
	 }
	 
	 @Test
	 public void saveTaskWithNull()
		{
			Task task=new Task();
			
			  task.setTaskName("Learn JUNIT");
			    task.setDescription("started learning");
			    task.setProgress(Progress.IN_PROGRESS);

			    Task savedTask = new Task();
			    savedTask.setId(1L);
			    savedTask.setTaskName("Learn JUNIT");
			    savedTask.setDescription("started learning");
			    savedTask.setProgress(Progress.IN_PROGRESS);
			    
			    when(taskService.saveTask(task)).thenReturn(null);
			    
			    Task result=taskController.createTask(task);
			    
			    assertNull(result);
			    
			    verify(taskService,times(1)).saveTask(task);
		}
	 
	 @Test
	  public void saveTaskWithException() {
	      when(taskService.saveTask(null)).thenThrow(new NullPointerException("The given task should not be null"));

	      Exception e=assertThrows(NullPointerException.class,()->{
	    	  Task result = taskController.createTask(null);
	    	  
	      });
	      assertEquals("The given task should not be null",e.getMessage());
	      verify(taskService, times(1)).saveTask(null);
	  }
}