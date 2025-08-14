package com.sss.cloud.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.sss.cloud.entity.Student;
import com.sss.cloud.feignclient.AddressFeignClient;
import com.sss.cloud.repository.StudentRepository;
import com.sss.cloud.request.CreateStudentRequest;
import com.sss.cloud.response.AddressResponse;
import com.sss.cloud.response.StudentResponse;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import reactor.core.publisher.Mono;

@Service
public class StudentService {
	@Autowired
	StudentRepository studentRepository;
	
	@Autowired
	WebClient webClient;
	
	@Autowired
	AddressFeignClient addressFeignClient;
	
	@Autowired
	CommonService commonService;
	
	public StudentResponse createStudent(CreateStudentRequest createStudentRequest)
	{
		Student student=new Student();
		student.setFirstName(createStudentRequest.getFirstName());
		student.setLastName(createStudentRequest.getLastName());
		student.setEmail(createStudentRequest.getEmail());
		student.setAddressId(createStudentRequest.getAddressId());
		
		student=studentRepository.save(student);
		
		StudentResponse studentResponse=new StudentResponse(student);
		//web client
		//studentResponse.setAddressResponse(getAddressById(student.getAddressId()));
		
		//feign client
		//studentResponse.setAddressResponse(addressFeignClient.getById(student.getAddressId()));
		
		//fallback method
		studentResponse.setAddressResponse(commonService.getAddressById(student.getAddressId()));
		
		return studentResponse;
	}
	
	
	public StudentResponse getById(long id)
	{
		Student student=studentRepository.findById(id).get();
		StudentResponse studentResponse=new StudentResponse(student);
		//web client
		//studentResponse.setAddressResponse(getAddressById(student.getAddressId()));
		
		//feign client
		//studentResponse.setAddressResponse(addressFeignClient.getById(student.getAddressId()));
		
		//fallback method
		studentResponse.setAddressResponse(commonService.getAddressById(student.getAddressId()));
		return studentResponse;
	}
	//web client
	/*public AddressResponse getAddressById(long addressId)
	{
		Mono<AddressResponse> addressResponse=
				webClient.get().uri("/getById/"+addressId)
		.retrieve().bodyToMono(AddressResponse.class);
		
		return addressResponse.block();
	}*/
	
	
}
