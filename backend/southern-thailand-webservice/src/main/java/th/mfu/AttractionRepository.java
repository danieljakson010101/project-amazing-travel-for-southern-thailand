package th.mfu;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import th.mfu.domain.Attraction;

public interface AttractionRepository extends CrudRepository<Attraction, Long> {
    List<Attraction> findAll();
    List<Attraction> findByNameContainingIgnoreCase(String name);
}