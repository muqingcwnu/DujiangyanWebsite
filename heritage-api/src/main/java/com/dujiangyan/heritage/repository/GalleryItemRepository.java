package com.dujiangyan.heritage.repository;

import com.dujiangyan.heritage.entity.GalleryItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GalleryItemRepository extends JpaRepository<GalleryItem, Long> {
    List<GalleryItem> findAllByOrderBySortOrderAsc();
    List<GalleryItem> findByCategoryOrderBySortOrderAsc(String category);
}
