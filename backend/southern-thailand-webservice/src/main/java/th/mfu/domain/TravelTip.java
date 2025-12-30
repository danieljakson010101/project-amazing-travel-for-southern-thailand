package th.mfu.domain;

import javax.persistence.*;

@Entity
@Table(name="travel_tip")
public class TravelTip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "attraction_id")
    private Attraction attraction;
    
    private String tipTitle;
    private String tipContent;
    private String tipType; // e.g., "Transportation", "Food", "Safety", "Best Time"
    
    public TravelTip() {
    }
    
    public TravelTip(String tipTitle, String tipContent, String tipType) {
        this.tipTitle = tipTitle;
        this.tipContent = tipContent;
        this.tipType = tipType;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Attraction getAttraction() {
        return attraction;
    }
    
    public void setAttraction(Attraction attraction) {
        this.attraction = attraction;
    }
    
    public String getTipTitle() {
        return tipTitle;
    }
    
    public void setTipTitle(String tipTitle) {
        this.tipTitle = tipTitle;
    }
    
    public String getTipContent() {
        return tipContent;
    }
    
    public void setTipContent(String tipContent) {
        this.tipContent = tipContent;
    }
    
    public String getTipType() {
        return tipType;
    }
    
    public void setTipType(String tipType) {
        this.tipType = tipType;
    }
}