package com.dujiangyan.heritage.repository;

import com.dujiangyan.heritage.entity.HeritageSection;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface HeritageSectionRepository extends JpaRepository<HeritageSection, Long> {
    List<HeritageSection> findAllByPublishedTrueOrderBySortOrderAsc();
    Optional<HeritageSection> findBySectionKey(String sectionKey);
    boolean existsBySectionKey(String sectionKey);
}
