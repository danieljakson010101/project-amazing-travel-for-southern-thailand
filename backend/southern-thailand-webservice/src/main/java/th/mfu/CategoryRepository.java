package th.mfu;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import th.mfu.domain.Category;

public interface CategoryRepository extends CrudRepository<Category, Long> {
    List<Category> findAll();
}