package com.dujiangyan.heritage.config;

import com.dujiangyan.heritage.entity.*;
import com.dujiangyan.heritage.repository.*;
import com.dujiangyan.heritage.service.AuthService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(
            AuthService authService,
            HeritageSectionRepository heritageRepo,
            GalleryItemRepository galleryRepo,
            TimelineEventRepository timelineRepo) {
        return args -> {
            authService.seedUserIfMissing("admin", "admin123", Role.ADMIN);
            authService.seedUserIfMissing("visitor", "visitor123", Role.USER);

            if (heritageRepo.count() == 0) {
                seedHeritage(heritageRepo);
            }
            if (galleryRepo.count() == 0) {
                seedGallery(galleryRepo);
            }
            if (timelineRepo.count() == 0) {
                seedTimeline(timelineRepo);
            }
        };
    }

    private void seedHeritage(HeritageSectionRepository repo) {
        HeritageSection intro = new HeritageSection();
        intro.setSectionKey("intro");
        intro.setTitleEn("Ancient Engineering Marvel");
        intro.setTitleCn("古代工程奇迹");
        intro.setBodyEn("Built around 256 BC by Li Bing and his son, the Dujiangyan Irrigation System tamed the Min River without a dam — diverting water, controlling floods, and irrigating the Chengdu Plain for over two millennia.");
        intro.setBodyCn("约公元前256年，李冰父子修建的都江堰无坝引水，驯服岷江，防洪灌溉成都平原两千余年。");
        intro.setImageUrl("/images/water/dujiangyan-overview.jpg");
        intro.setSortOrder(1);
        repo.save(intro);

        HeritageSection unesco = new HeritageSection();
        unesco.setSectionKey("unesco");
        unesco.setTitleEn("UNESCO World Heritage");
        unesco.setTitleCn("联合国教科文组织世界遗产");
        unesco.setBodyEn("Inscribed in 2000, Dujiangyan is recognized as an outstanding example of ancient Chinese hydraulic engineering and landscape design.");
        unesco.setBodyCn("2000年列入世界遗产名录，都江堰是中国古代水利与景观设计的杰出典范。");
        unesco.setImageUrl("/images/unesco/world-heritage.jpg");
        unesco.setSortOrder(2);
        repo.save(unesco);

        HeritageSection water = new HeritageSection();
        water.setSectionKey("water-tech");
        water.setTitleEn("Three Great Works");
        water.setTitleCn("三大工程");
        water.setBodyEn("The Fish Mouth divides the river, the Flying Sand Weir discharges sediment, and the Bottle-Neck Channel regulates flow — together they form a self-maintaining hydraulic system.");
        water.setBodyCn("鱼嘴分水、飞沙堰排沙、宝瓶口控流，三者构成自维持的水利体系。");
        water.setImageUrl("/images/water-tech/fish-mouth.jpg");
        water.setSortOrder(3);
        repo.save(water);

        HeritageSection bridge = new HeritageSection();
        bridge.setSectionKey("bridge-update");
        bridge.setTitleEn("Anlan Bridge Restoration Complete");
        bridge.setTitleCn("安澜索桥修缮工程竣工");
        bridge.setBodyEn("The latest round of bamboo-cable and deck maintenance preserves the 安澜索桥 tradition while improving safety for daily crossings.");
        bridge.setBodyCn("本轮竹缆与桥面维护在保留安澜索桥传统工艺的同时，提升了日常通行的安全性。");
        bridge.setImageUrl("/images/bridge/anlan-bridge.jpg");
        bridge.setSortOrder(4);
        repo.save(bridge);

        HeritageSection visitor = new HeritageSection();
        visitor.setSectionKey("visitor-center");
        visitor.setTitleEn("Digital Heritage Tour Launched");
        visitor.setTitleCn("数字遗产导览正式上线");
        visitor.setBodyEn("Interactive maps and AR overlays at the visitor center help guests read the hydraulic landscape in real time.");
        visitor.setBodyCn("游客中心互动地图与 AR 叠加，帮助参观者实时解读水利景观。");
        visitor.setImageUrl("/images/water/dujiangyan-overview.jpg");
        visitor.setSortOrder(5);
        repo.save(visitor);
    }

    private void seedGallery(GalleryItemRepository repo) {
        GalleryItem bridge = new GalleryItem();
        bridge.setCategory("bridge");
        bridge.setSrc("/images/bridge/anlan-bridge.jpg");
        bridge.setAltEn("Anlan Suspension Bridge");
        bridge.setAltCn("安澜索桥");
        bridge.setCaptionEn("The Anlan Bridge spans the inner and outer rivers at Dujiangyan.");
        bridge.setCaptionCn("安澜桥横跨都江堰内外江。");
        bridge.setSortOrder(1);
        repo.save(bridge);

        GalleryItem flood = new GalleryItem();
        flood.setCategory("water");
        flood.setSrc("/images/water/flood-control.jpg");
        flood.setAltEn("Flood control weir");
        flood.setAltCn("防洪堰");
        flood.setCaptionEn("Flying Sand Weir during high water season.");
        flood.setCaptionCn("丰水期飞沙堰排洪排沙。");
        flood.setSortOrder(2);
        repo.save(flood);

        GalleryItem fishMouth = new GalleryItem();
        fishMouth.setCategory("water");
        fishMouth.setSrc("/images/water-tech/fish-mouth.jpg");
        fishMouth.setAltEn("Fish Mouth water divider");
        fishMouth.setAltCn("鱼嘴分水堤");
        fishMouth.setCaptionEn("The Fish Mouth splits the Min River into inner and outer channels.");
        fishMouth.setCaptionCn("鱼嘴将岷江分为内江与外江。");
        fishMouth.setSortOrder(3);
        repo.save(fishMouth);

        GalleryItem bottle = new GalleryItem();
        bottle.setCategory("heritage");
        bottle.setSrc("/images/unesco/world-heritage.jpg");
        bottle.setAltEn("Bottle-Neck Channel entrance");
        bottle.setAltCn("宝瓶口");
        bottle.setCaptionEn("The Bottle-Neck Channel regulates flow into the Chengdu Plain.");
        bottle.setCaptionCn("宝瓶口控流，引水入成都平原。");
        bottle.setSortOrder(4);
        repo.save(bottle);
    }

    private void seedTimeline(TimelineEventRepository repo) {
        TimelineEvent e1 = new TimelineEvent();
        e1.setEventYear("256 BC");
        e1.setTitleEn("Construction begins");
        e1.setTitleCn("始建");
        e1.setBodyEn("Governor Li Bing directs construction of the Dujiangyan system.");
        e1.setBodyCn("蜀郡太守李冰主持修建都江堰。");
        e1.setSortOrder(1);
        repo.save(e1);

        TimelineEvent e2 = new TimelineEvent();
        e2.setEventYear("2000");
        e2.setTitleEn("UNESCO inscription");
        e2.setTitleCn("列入世界遗产");
        e2.setBodyEn("Dujiangyan recognized as World Cultural Heritage.");
        e2.setBodyCn("都江堰被列入世界文化遗产名录。");
        e2.setSortOrder(2);
        repo.save(e2);

        TimelineEvent e3 = new TimelineEvent();
        e3.setEventYear("1935");
        e3.setTitleEn("Modern reinforcement");
        e3.setTitleCn("近代加固");
        e3.setBodyEn("Engineering upgrades strengthen the system for modern flood seasons.");
        e3.setBodyCn("近代工程加固，提升系统应对现代汛期的能力。");
        e3.setSortOrder(3);
        repo.save(e3);

        TimelineEvent e4 = new TimelineEvent();
        e4.setEventYear("2026");
        e4.setTitleEn("Digital heritage initiative");
        e4.setTitleCn("数字遗产计划");
        e4.setBodyEn("Interactive documentation and monitoring bring ancient hydraulics into the classroom.");
        e4.setBodyCn("互动文档与监测体系，让古老水利走进课堂。");
        e4.setSortOrder(4);
        repo.save(e4);
    }
}
