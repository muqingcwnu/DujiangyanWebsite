package com.dujiangyan.heritage.repository;

import com.dujiangyan.heritage.entity.TimelineEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TimelineEventRepository extends JpaRepository<TimelineEvent, Long> {
    List<TimelineEvent> findAllByOrderBySortOrderAsc();
}
