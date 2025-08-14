package com.sss.cloud.service;


import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sss.cloud.entity.Address;
import com.sss.cloud.repository.AddressRepository;
import com.sss.cloud.request.CreateAddressRequest;
import com.sss.cloud.response.AddressResponse;

@Service
public class AddressService {
	
	Logger logger=LoggerFactory.getLogger(AddressService.class);
	@Autowired
	AddressRepository addressRepository;
	
	public AddressResponse createAddress(CreateAddressRequest createAddressRequest)
	{
		Address address=new Address();
		address.setStreet(createAddressRequest.getStreet());
		address.setCity(createAddressRequest.getCity());
		
		addressRepository.save(address);
		return new AddressResponse(address);
	}
	
	public AddressResponse getById(long id)
	{
		logger.info("inside getbyid "+id);
		
		Address address=addressRepository.findById(id).get();
		return new AddressResponse(address);
		
	}
	 
}
