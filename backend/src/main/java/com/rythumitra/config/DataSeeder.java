package com.rythumitra.config;

import com.rythumitra.model.*;
import com.rythumitra.repository.CropRepository;
import com.rythumitra.repository.MessageRepository;
import com.rythumitra.repository.PurchaseRequestRepository;
import com.rythumitra.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CropRepository cropRepository;
    private final PurchaseRequestRepository purchaseRequestRepository;
    private final MessageRepository messageRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      CropRepository cropRepository,
                      PurchaseRequestRepository purchaseRequestRepository,
                      MessageRepository messageRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.cropRepository = cropRepository;
        this.purchaseRequestRepository = purchaseRequestRepository;
        this.messageRepository = messageRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        User farmer1 = createUser("Ramesh Reddy", "farmer@rythumitra.com", "farmer123",
                "+91 98480 11223", Role.FARMER, "Kadapa, AP",
                "Reddy Natural Farms", "Vegetable & Spice Grower");
        User farmer2 = createUser("Srinivas Rao", "srinivas@rythumitra.com", "farmer123",
                "+91 98490 22334", Role.FARMER, "Tirupati, AP",
                "Balaji Paddy & Grains", "Grain Farmer");
        User farmer3 = createUser("Lakshmi Narayana", "lakshmi@rythumitra.com", "farmer123",
                "+91 97010 33445", Role.FARMER, "Anantapur, AP",
                "Rayalaseema Chilli Estate", "Spice & Commercial Grower");
        User farmer4 = createUser("Venkatesh Naidu", "venkatesh@rythumitra.com", "farmer123",
                "+91 94401 55667", Role.FARMER, "Vijayawada, AP",
                "Krishna Valley Orchards", "Fruit & Organic Farmer");

        User owner1 = createUser("Anand Kumar", "owner@rythumitra.com", "owner123",
                "+91 99890 77889", Role.OWNER, "Hyderabad, TS",
                "FreshMart Supermarkets", "Supermarket Chain");
        User owner2 = createUser("Priya Sharma", "priya.hotel@rythumitra.com", "owner123",
                "+91 91234 66778", Role.OWNER, "Bengaluru, KA",
                "GreenLeaf Grand Hotels", "Hotel & Catering");

        userRepository.saveAll(Arrays.asList(farmer1, farmer2, farmer3, farmer4, owner1, owner2));

        Crop c1 = createCrop("Fresh Tomatoes", "Vegetables", 1200.0, "kg", 20.0,
                "Kadapa, AP", LocalDate.now().minusDays(2),
                "Vine-ripened Grade-A desi and hybrid tomatoes harvested fresh from our Kadapa farm. Zero chemical ripening, ideal for supermarkets and restaurants.",
                "/images/crops/tomatoes.svg", farmer1);

        Crop c2 = createCrop("Sona Masoori Paddy (Rice)", "Grains & Paddy", 45.0, "quintal", 2200.0,
                "Tirupati, AP", LocalDate.now().minusDays(5),
                "Clean, low-moisture Sona Masoori paddy harvested directly from irrigated Tirupati fields. Direct mill and wholesale bulk supply available.",
                "/images/crops/paddy.svg", farmer2);

        Crop c3 = createCrop("Guntur Red Chillies", "Spices", 850.0, "kg", 120.0,
                "Anantapur, AP", LocalDate.now().minusDays(4),
                "Sun-dried Teja and Byadgi variety red chillies with rich natural colour and strong aroma. Packed in clean 25 kg gunny sacks.",
                "/images/crops/chillies.svg", farmer3);

        Crop c4 = createCrop("Organic Finger Turmeric", "Spices", 600.0, "kg", 95.0,
                "Nizamabad, TS", LocalDate.now().minusDays(7),
                "High-curcumin (4.8%) cured turmeric fingers grown without synthetic pesticides. Direct farm-gate pricing.",
                "/images/crops/turmeric.svg", farmer1);

        Crop c5 = createCrop("Banganapalle Mangoes", "Fruits", 900.0, "kg", 65.0,
                "Vijayawada, AP", LocalDate.now().minusDays(1),
                "Carbide-free naturally matured Banganapalle mangoes picked at peak sweetness. Ready for supermarket shelves.",
                "/images/crops/mangoes.svg", farmer4);

        Crop c6 = createCrop("Kurnool Red Onions", "Vegetables", 30.0, "quintal", 1850.0,
                "Kurnool, AP", LocalDate.now().minusDays(3),
                "Well-cured medium-to-large red onions with long shelf life. Ideal for hotel kitchens and wholesale mandis.",
                "/images/crops/onions.svg", farmer3);

        Crop c7 = createCrop("Sweet Golden Corn", "Grains & Paddy", 700.0, "kg", 28.0,
                "Guntur, AP", LocalDate.now().minusDays(1),
                "Fresh sweet corn cobs harvested early morning for maximum tenderness. Bulk crates ready for immediate dispatch.",
                "/images/crops/corn.svg", farmer2);

        Crop c8 = createCrop("Farm Fresh Toor Dal", "Pulses", 22.0, "quintal", 7600.0,
                "Warangal, TS", LocalDate.now().minusDays(8),
                "Unpolished, farm-cleaned red gram (toor dal) rich in protein. Direct from grower cooperative.",
                "/images/crops/pulses.svg", farmer4);

        cropRepository.saveAll(Arrays.asList(c1, c2, c3, c4, c5, c6, c7, c8));

        PurchaseRequest pr1 = new PurchaseRequest();
        pr1.setCrop(c1);
        pr1.setOwner(owner1);
        pr1.setFarmer(farmer1);
        pr1.setRequestedQuantity(250.0);
        pr1.setUnit("kg");
        pr1.setOfferedPricePerUnit(20.0);
        pr1.setTotalAmount(5000.0);
        pr1.setDeliveryLocation("FreshMart Hub, Madhapur, Hyderabad");
        pr1.setMessage("Need 250 kg Grade-A tomatoes in plastic crates for weekend supermarket stock.");
        pr1.setStatus(RequestStatus.PENDING);
        pr1.setFarmerRead(false);
        pr1.setOwnerRead(true);

        PurchaseRequest pr2 = new PurchaseRequest();
        pr2.setCrop(c3);
        pr2.setOwner(owner2);
        pr2.setFarmer(farmer3);
        pr2.setRequestedQuantity(120.0);
        pr2.setUnit("kg");
        pr2.setOfferedPricePerUnit(120.0);
        pr2.setTotalAmount(14400.0);
        pr2.setDeliveryLocation("GreenLeaf Kitchen Store, Indiranagar, Bengaluru");
        pr2.setMessage("Confirmed monthly order for our hotel chain kitchens.");
        pr2.setStatus(RequestStatus.ACCEPTED);
        pr2.setFarmerRead(true);
        pr2.setOwnerRead(false);

        PurchaseRequest pr3 = new PurchaseRequest();
        pr3.setCrop(c2);
        pr3.setOwner(owner1);
        pr3.setFarmer(farmer2);
        pr3.setRequestedQuantity(10.0);
        pr3.setUnit("quintal");
        pr3.setOfferedPricePerUnit(2200.0);
        pr3.setTotalAmount(22000.0);
        pr3.setDeliveryLocation("FreshMart Grain Depot, Hyderabad");
        pr3.setMessage("Direct mill pickup arranged with our transport.");
        pr3.setStatus(RequestStatus.COMPLETED);
        pr3.setFarmerRead(true);
        pr3.setOwnerRead(true);

        purchaseRequestRepository.saveAll(Arrays.asList(pr1, pr2, pr3));

        Message m1 = new Message();
        m1.setCrop(c1);
        m1.setPurchaseRequest(pr1);
        m1.setSender(owner1);
        m1.setReceiver(farmer1);
        m1.setContent("Namaste Ramesh garu! Can you dispatch 250 kg tomatoes tomorrow morning to Hyderabad?");
        m1.setIsRead(false);

        Message m2 = new Message();
        m2.setCrop(c3);
        m2.setPurchaseRequest(pr2);
        m2.setSender(farmer3);
        m2.setReceiver(owner2);
        m2.setContent("Your 120 kg Guntur Red Chillies order is packed and ready for pickup!");
        m2.setIsRead(false);

        messageRepository.saveAll(Arrays.asList(m1, m2));
    }

    private User createUser(String fullName, String email, String rawPassword, String phone,
                            Role role, String location, String businessName, String businessType) {
        User u = new User();
        u.setFullName(fullName);
        u.setEmail(email);
        u.setPassword(passwordEncoder.encode(rawPassword));
        u.setPhone(phone);
        u.setRole(role);
        u.setLocation(location);
        u.setBusinessName(businessName);
        u.setBusinessType(businessType);
        return u;
    }

    private Crop createCrop(String name, String category, Double qty, String unit, Double price,
                            String location, LocalDate harvestDate, String desc, String imageUrl, User farmer) {
        Crop c = new Crop();
        c.setName(name);
        c.setCategory(category);
        c.setQuantity(qty);
        c.setUnit(unit);
        c.setPricePerUnit(price);
        c.setLocation(location);
        c.setHarvestDate(harvestDate);
        c.setDescription(desc);
        c.setImageUrl(imageUrl);
        c.setFarmer(farmer);
        c.refreshStatusFromQuantity();
        return c;
    }
}
