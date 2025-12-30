package th.mfu;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import th.mfu.domain.Location;

public interface LocationRepository extends CrudRepository<Location, Long> {
    List<Location> findAll();
}