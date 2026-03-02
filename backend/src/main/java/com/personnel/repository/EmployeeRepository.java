package com.personnel.repository;

import com.personnel.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByDepartmentId(Long departmentId);

    List<Employee> findByStatus(Employee.EmployeeStatus status);

    @Query("SELECT e FROM Employee e WHERE LOWER(e.firstName) LIKE LOWER(CONCAT('%', :q, '%')) " +
            "OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :q, '%')) " +
            "OR LOWER(e.email) LIKE LOWER(CONCAT('%', :q, '%')) " +
            "OR LOWER(e.position) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Employee> search(@Param("q") String query);

    long countByStatus(Employee.EmployeeStatus status);

    boolean existsByEmail(String email);
}
