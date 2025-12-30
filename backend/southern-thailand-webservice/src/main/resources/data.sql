-- Insert Locations
INSERT INTO location (id, province, district, region) VALUES (1, 'Phuket', 'Mueang Phuket', 'Andaman Coast');
INSERT INTO location (id, province, district, region) VALUES (2, 'Krabi', 'Ao Nang', 'Andaman Coast');
INSERT INTO location (id, province, district, region) VALUES (3, 'Surat Thani', 'Ko Samui', 'Gulf of Thailand');
INSERT INTO location (id, province, district, region) VALUES (4, 'Phang Nga', 'Takua Pa', 'Andaman Coast');
INSERT INTO location (id, province, district, region) VALUES (5, 'Trang', 'Mueang Trang', 'Andaman Coast');

-- Insert Categories
INSERT INTO category (id, name, description) VALUES (1, 'Beach', 'Beautiful beaches and coastal areas');
INSERT INTO category (id, name, description) VALUES (2, 'Temple', 'Historic temples and religious sites');
INSERT INTO category (id, name, description) VALUES (3, 'National Park', 'Natural parks and wildlife areas');
INSERT INTO category (id, name, description) VALUES (4, 'Island', 'Tropical islands and island hopping destinations');
INSERT INTO category (id, name, description) VALUES (5, 'Cultural Site', 'Museums, cultural centers, and heritage sites');

-- Insert Attractions
INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1001, 'Patong Beach', 'Famous beach with vibrant nightlife and water activities. Popular destination for tourists with crystal clear water and white sand.', 
'https://a.cdn-hotels.com/gdcs/production9/d373/472cd0fd-e139-42de-85a3-536c7559b321.jpg', 4.5, 0.0, 1, 1, '2024-01-15T10:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1002, 'Railay Beach', 'Stunning limestone cliffs and rock climbing paradise. Accessible only by boat, offering pristine beaches and adventure activities.', 
'https://www.weseektravel.com/wp-content/uploads/2023/04/how-to-get-to-railay-beach-1-1024x640.jpg', 4.8, 0.0, 2, 1, '2024-01-16T11:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1003, 'Big Buddha Phuket', 'Iconic 45-meter tall marble statue overlooking Phuket. Offers panoramic views and spiritual experience.', 
'https://shippedaway.com/wp-content/uploads/2023/11/Big-Buddha-Phuket-Thailand-23.jpg', 4.6, 0.0, 1, 2, '2024-01-17T09:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1004, 'Phi Phi Islands', 'World-famous tropical paradise with emerald waters. Perfect for snorkeling, diving, and beach relaxation.', 
'https://backpackingworldwide.com/wp-content/uploads/2019/08/Sunrise-Phi-Phi-Trip-from-Phuket-.jpg', 4.9, 400.0, 2, 4, '2024-01-18T08:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1005, 'Khao Sok National Park', 'Ancient rainforest with limestone mountains and Cheow Lan Lake. Wildlife watching and jungle trekking paradise.', 
'https://wearetravelgirls.com/wp-content/uploads/2019/06/Khao-Sok-National-Park-Moutains.jpg', 4.7, 300.0, 3, 3, '2024-01-19T10:30:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1006, 'James Bond Island', 'Famous limestone rock featured in James Bond movie. Unique geological formation in Phang Nga Bay.', 
'https://th.bing.com/th/id/R.ef2ba53f007f32b8c6459375c7bfbe33?rik=iUwcQeopZk9onA&pid=ImgRaw&r=0', 4.4, 300.0, 4, 4, '2024-01-20T09:30:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1007, 'Emerald Cave (Tham Morakot)', 'Hidden lagoon accessible through dark cave tunnel. Unique swimming experience in secluded emerald waters.', 
'https://mainstreamadventures.com/wp-content/uploads/2022/07/emeraldcove.jpg', 4.7, 200.0, 5, 3, '2024-01-21T11:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1008, 'Wat Chalong', 'Most important Buddhist temple in Phuket. Beautiful architecture and spiritual significance.', 
'https://www.sunsuri-phuket.com/wp-content/uploads/2019/07/pic-wat-chalong.jpg', 4.5, 0.0, 1, 2, '2024-01-22T10:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1009, 'Similan Islands', 'World-class diving destination with pristine coral reefs. Stunning underwater biodiversity and clear waters.', 
'https://th.bing.com/th/id/R.98b3571b85e7cc15c92e1bbf32b40803?rik=MaftFvLJZ23xUQ&pid=ImgRaw&r=0', 4.9, 600.0, 4, 4, '2024-01-23T08:00:00');

INSERT INTO attraction (id, name, description, image_url, rating, entrance_fee, location_id, category_id, created_date) 
VALUES (1010, 'Koh Samui Beaches', 'Tropical island paradise with numerous beautiful beaches. Palm-fringed shores and luxury resorts.', 
'https://img.freepik.com/premium-photo/aerial-view-beach-sea-ocean-koh-samui-island_762785-28964.jpg', 4.6, 0.0, 3, 1, '2024-01-24T09:00:00');

-- Insert Reviews
INSERT INTO review (id, attraction_id, reviewer_name, comment, rating, review_date) 
VALUES (2001, 1001, 'Sarah Johnson', 'Amazing beach with great atmosphere! Lots of activities and restaurants nearby.', 5, '2024-02-01T14:30:00');

INSERT INTO review (id, attraction_id, reviewer_name, comment, rating, review_date) 
VALUES (2002, 1002, 'Michael Chen', 'Absolutely breathtaking! The boat ride is worth it. Best beach I have ever visited.', 5, '2024-02-02T16:00:00');

INSERT INTO review (id, attraction_id, reviewer_name, comment, rating, review_date) 
VALUES (2003, 1004, 'Emma Williams', 'Paradise on earth! Crystal clear water and stunning scenery. A must-visit destination.', 5, '2024-02-03T11:00:00');

INSERT INTO review (id, attraction_id, reviewer_name, comment, rating, review_date) 
VALUES (2004, 1005, 'David Brown', 'Incredible nature experience. The lake is stunning and jungle trekking was memorable.', 4, '2024-02-04T15:30:00');

-- Insert Travel Tips
INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3001, 1001, 'Best Time to Visit', 'Visit early morning or late afternoon to avoid crowds and strong sun. November to February offers best weather.', 'Best Time');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3002, 1002, 'How to Get There', 'Take longtail boat from Ao Nang Beach or Railay West. Boats run frequently, takes about 10-15 minutes.', 'Transportation');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3003, 1004, 'What to Bring', 'Bring snorkeling gear, sunscreen, and waterproof bag. Book tour in advance during peak season.', 'Safety');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3004, 1005, 'Accommodation', 'Stay in floating bungalows on Cheow Lan Lake for unique experience. Book jungle trekking tours with local guides.', 'Accommodation');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3005, 1003, 'Dress Code', 'Dress modestly when visiting temples. Cover shoulders and knees. Remove shoes before entering.', 'Cultural');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3006, 1006, 'Tour Booking', 'Book full-day tour from Phuket including lunch and kayaking. Tours typically include multiple islands.', 'Transportation');

INSERT INTO travel_tip (id, attraction_id, tip_title, tip_content, tip_type) 
VALUES (3007, 1009, 'Diving Info', 'Diving season is November to April. Book liveaboard trips for best experience. Certification required for diving.', 'Activity');