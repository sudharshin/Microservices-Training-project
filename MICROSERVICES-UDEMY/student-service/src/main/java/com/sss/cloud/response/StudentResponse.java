package com.sss.cloud.response;

import com.sss.cloud.entity.Student;

import lombok.Data;

@Data
public class StudentResponse {
	private long Id;
	
	private String firstName;
	
	private String lastName;
	
	private String email;
	
	private AddressResponse addressResponse;
	
	public StudentResponse(Student student)
	{
		this.Id=student.getId();
		this.firstName=student.getFirstName();
		this.lastName=student.getLastName();
		this.email=student.getEmail();
	
	}
}
