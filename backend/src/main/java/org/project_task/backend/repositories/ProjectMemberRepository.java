package org.project_task.backend.repositories;

import org.project_task.backend.entities.ProjectMember;
import org.project_task.backend.entities.ProjectMemberId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProjectMemberRepository extends JpaRepository<ProjectMember, ProjectMemberId> {
    @Query("select mp from ProjectMember mp where mp.id.projectId = :idp")
    Optional<ProjectMember> findByProjectId(@Param("idp") Long projectId);

    @Query("select mp from ProjectMember mp where mp.id.projectId = :idp and mp.id.userId = :idu")
    Optional<ProjectMember> findMembership(@Param("idp") Long projectId, @Param("idu") Long userId);
}
