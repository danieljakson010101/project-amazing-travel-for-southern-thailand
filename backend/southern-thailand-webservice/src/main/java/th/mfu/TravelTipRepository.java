package th.mfu;

import java.util.List;
import org.springframework.data.repository.CrudRepository;
import th.mfu.domain.TravelTip;

public interface TravelTipRepository extends CrudRepository<TravelTip, Long> {
    List<TravelTip> findAll();
}