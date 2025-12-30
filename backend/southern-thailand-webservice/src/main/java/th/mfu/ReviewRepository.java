package th.mfu;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import th.mfu.domain.Review;

public interface ReviewRepository extends CrudRepository<Review, Long> {
    List<Review> findAll();
}