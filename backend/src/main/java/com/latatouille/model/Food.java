package com.latatouille.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Entity
public class Food {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;

    private String description;
    private Long price;

    @ManyToOne
    private Category foodCategory;

    @Column(length = 1000)
    @ElementCollection
    private List<String> images;

    private boolean available;

    @ManyToOne
    private Restaurant restaurant;

    private boolean isVegeterian;

//    @Column(nullable = false) // Ensure column is not nullable
//    private boolean isSeasonal = false; // Provide default value

//    private boolean isSeasonal;

//    @Column(name = "is_seasonl") // Specify the column name
//    private boolean isSeasonal;

//    @Column(name = "is_seasonl", columnDefinition = "BOOLEAN DEFAULT FALSE")
//    private boolean isSeasonal;

    @Column(name = "is_seasonl", columnDefinition = "BOOLEAN DEFAULT FALSE")
    private boolean isSeasonal;




    @ManyToMany
    private List<IngredientsItem> ingredients = new ArrayList<>();


    private Date creationDate;
}
