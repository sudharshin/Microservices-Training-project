package com.app.todolist.exception;

import com.app.todolist.exception.NotFoundException; 

public class NotFoundException extends RuntimeException{
    public NotFoundException(String msg)
    {
        super(msg);
    }
}