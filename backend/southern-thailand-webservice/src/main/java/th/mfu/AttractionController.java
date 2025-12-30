package th.mfu;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import th.mfu.domain.Attraction;
import th.mfu.domain.Review;
import th.mfu.domain.TravelTip;

@RestController
public class AttractionController {
    
    @Autowired
    private AttractionRepository attractionRepository;
    
    @Autowired
    private LocationRepository locationRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private ReviewRepository reviewRepository;
    
    @Autowired
    private TravelTipRepository travelTipRepository;
    
    // GET single attraction by ID
    @GetMapping("/attractions/{id}")
    public ResponseEntity<Attraction> retrieveAttraction(@PathVariable("id") long id) {
        Optional<Attraction> attraction = attractionRepository.findById(id);
        if (attraction.isPresent()) {
            Attraction entity = attraction.get();
            return new ResponseEntity<>(entity, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
    
    // GET all attractions
    @GetMapping("/attractions")
    public ResponseEntity<List<Attraction>> retrieveAllAttractions() {
        List<Attraction> attractions = attractionRepository.findAll();
        return new ResponseEntity<>(attractions, HttpStatus.OK);
    }
    
    // POST create new attraction
    @PostMapping("/attractions")
    public ResponseEntity<String> createAttraction(@RequestBody Attraction attraction) {
        attractionRepository.save(attraction);
        return new ResponseEntity<>(HttpStatus.CREATED);
    }
    
    // PUT update attraction
    @PutMapping("/attractions/{id}")
    public ResponseEntity<String> updateAttraction(@RequestBody Attraction attraction, @PathVariable("id") long id) {
        Optional<Attraction> attr = attractionRepository.findById(id);
        if(!attr.isPresent()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        attraction.setId(id);
        attractionRepository.save(attraction);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    
    // DELETE single attraction
    @DeleteMapping("/attractions/{id}")
    public ResponseEntity<String> deleteAttraction(@PathVariable("id") long id) {
        Optional<Attraction> optionalEntity = attractionRepository.findById(id);
        if (optionalEntity.isPresent()) {
            Attraction attraction = optionalEntity.get();
            attractionRepository.delete(attraction);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    
    // DELETE all attractions
    @DeleteMapping("/attractions")
    public ResponseEntity<String> deleteAllAttractions() {
        attractionRepository.deleteAll();
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    
    // Search attractions by name
    @GetMapping("/attractions/search")
    public ResponseEntity<List<Attraction>> searchAttractions(@RequestParam("name") String name) {
        List<Attraction> attractions = attractionRepository.findByNameContainingIgnoreCase(name);
        return new ResponseEntity<>(attractions, HttpStatus.OK);
    }
    
    // GET all reviews
    @GetMapping("/reviews")
    public ResponseEntity<List<Review>> retrieveAllReviews() {
        List<Review> reviews = reviewRepository.findAll();
        return new ResponseEntity<>(reviews, HttpStatus.OK);
    }
    
    // GET all travel tips
    @GetMapping("/traveltips")
    public ResponseEntity<List<TravelTip>> retrieveAllTravelTips() {
        List<TravelTip> tips = travelTipRepository.findAll();
        return new ResponseEntity<>(tips, HttpStatus.OK);
    }
}