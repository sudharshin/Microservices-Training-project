package com.sss.cloud.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sss.cloud.entity.Address;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long>{

}
