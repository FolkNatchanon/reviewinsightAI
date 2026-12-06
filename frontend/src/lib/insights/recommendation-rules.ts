export interface RecommendationRule {
    strength: string[];
    improvement: string[];
}

export interface CategoryRecommendationRules {
    fallback: RecommendationRule;
    subcategories: Record<string, RecommendationRule>;
}

export const DEFAULT_RECOMMENDATIONS: RecommendationRule = {
    strength: [
        "Maintain the current performance standards.",
        "Identify practices that contribute to positive customer experiences.",
        "Continue monitoring customer feedback for changes in satisfaction.",
    ],
    improvement: [
        "Review recurring negative customer feedback.",
        "Investigate potential causes of the reported issues.",
        "Implement corrective actions and monitor subsequent feedback.",
    ],
};

export const RECOMMENDATION_RULES:
    Record<string, CategoryRecommendationRules> = {

    // ========================================
    // FOOD
    // ========================================

    Food: {
        fallback: {
            strength: [
                "Maintain consistent food preparation standards.",
                "Identify menu items receiving positive feedback.",
                "Continue monitoring food-related customer satisfaction.",
            ],
            improvement: [
                "Review food-related customer complaints.",
                "Inspect current food preparation procedures.",
                "Monitor food quality after implementing improvements.",
            ],
        },

        subcategories: {
            Taste: {
                strength: [
                    "Maintain consistent recipes and seasoning standards.",
                    "Promote menu items receiving consistently positive feedback.",
                    "Conduct regular taste checks to maintain food consistency.",
                ],
                improvement: [
                    "Review recipes and seasoning consistency.",
                    "Conduct taste tests with kitchen staff.",
                    "Collect customer feedback after adjusting recipes.",
                ],
            },

            Quality: {
                strength: [
                    "Maintain current ingredient and preparation standards.",
                    "Document successful kitchen preparation procedures.",
                    "Continue regular food quality inspections.",
                ],
                improvement: [
                    "Review ingredient quality and supplier performance.",
                    "Inspect cooking and food preparation procedures.",
                    "Introduce regular food quality checks before serving.",
                ],
            },

            Temperature: {
                strength: [
                    "Maintain effective food holding and serving procedures.",
                    "Continue monitoring food temperature consistency.",
                    "Document successful kitchen-to-table workflows.",
                ],
                improvement: [
                    "Review food holding and serving procedures.",
                    "Reduce delays between food preparation and serving.",
                    "Implement temperature checks before serving.",
                ],
            },

            Freshness: {
                strength: [
                    "Maintain current ingredient freshness standards.",
                    "Continue effective inventory rotation practices.",
                    "Monitor supplier consistency.",
                ],
                improvement: [
                    "Review ingredient storage and inventory rotation.",
                    "Inspect supplier freshness standards.",
                    "Conduct regular ingredient freshness checks.",
                ],
            },

            "Portion Size": {
                strength: [
                    "Maintain consistent portion sizes.",
                    "Document standard serving quantities.",
                    "Monitor customer satisfaction with portion sizes.",
                ],
                improvement: [
                    "Review portion sizes against customer expectations.",
                    "Standardize serving quantities across menu items.",
                    "Evaluate portion sizes relative to menu prices.",
                ],
            },

            "Menu Variety": {
                strength: [
                    "Maintain the variety of popular menu options.",
                    "Monitor customer preferences across menu categories.",
                    "Introduce seasonal options without removing popular items.",
                ],
                improvement: [
                    "Review gaps in the current menu selection.",
                    "Collect feedback on desired menu options.",
                    "Evaluate new dishes based on customer demand.",
                ],
            },

            "Menu Items": {
                strength: [
                    "Identify and promote well-reviewed menu items.",
                    "Maintain consistent preparation of popular dishes.",
                    "Monitor customer preferences for individual dishes.",
                ],
                improvement: [
                    "Identify menu items receiving recurring complaints.",
                    "Review preparation standards for affected dishes.",
                    "Evaluate whether poorly reviewed items require changes.",
                ],
            },
        },
    },

    // ========================================
    // SERVICE
    // ========================================

    Service: {
        fallback: {
            strength: [
                "Maintain current customer service standards.",
                "Recognize effective service practices.",
                "Continue monitoring customer satisfaction.",
            ],
            improvement: [
                "Review recurring service-related complaints.",
                "Evaluate current service workflows.",
                "Provide targeted service improvement training.",
            ],
        },

        subcategories: {
            "Staff Attitude": {
                strength: [
                    "Recognize staff members demonstrating excellent service.",
                    "Document successful customer interaction practices.",
                    "Maintain customer service training standards.",
                ],
                improvement: [
                    "Provide customer service training.",
                    "Establish clear service behavior standards.",
                    "Monitor recurring customer complaints.",
                ],
            },

            "Waiting Time": {
                strength: [
                    "Maintain efficient service workflows.",
                    "Document effective staffing arrangements.",
                    "Monitor waiting times during peak hours.",
                ],
                improvement: [
                    "Identify bottlenecks in the service workflow.",
                    "Review staffing levels during peak hours.",
                    "Track waiting times and establish service time targets.",
                ],
            },

            "Order Accuracy": {
                strength: [
                    "Maintain effective order verification procedures.",
                    "Continue staff training on order handling.",
                    "Monitor order accuracy rates.",
                ],
                improvement: [
                    "Introduce order confirmation before preparation.",
                    "Verify completed orders before serving.",
                    "Review recurring order errors with staff.",
                ],
            },

            Reservation: {
                strength: [
                    "Maintain effective reservation procedures.",
                    "Continue clear communication with customers.",
                    "Monitor reservation-related satisfaction.",
                ],
                improvement: [
                    "Review the reservation management process.",
                    "Improve reservation confirmation procedures.",
                    "Monitor booking errors and customer waiting times.",
                ],
            },
        },
    },

    // ========================================
    // PRICE
    // ========================================

    Price: {
        fallback: {
            strength: [
                "Maintain transparent pricing practices.",
                "Monitor customer perceptions of pricing.",
                "Preserve pricing strategies receiving positive feedback.",
            ],
            improvement: [
                "Review pricing-related customer complaints.",
                "Evaluate pricing against customer expectations.",
                "Improve communication of prices and charges.",
            ],
        },

        subcategories: {
            Affordability: {
                strength: [
                    "Maintain accessible pricing for popular items.",
                    "Promote affordable menu options.",
                    "Monitor customer price sensitivity.",
                ],
                improvement: [
                    "Review prices against comparable competitors.",
                    "Evaluate affordable menu alternatives.",
                    "Improve transparency of additional charges.",
                ],
            },

            "Value for Money": {
                strength: [
                    "Maintain the balance between price and quality.",
                    "Promote menu items perceived as good value.",
                    "Monitor customer satisfaction with overall value.",
                ],
                improvement: [
                    "Evaluate food quality and portion sizes relative to price.",
                    "Identify products perceived as poor value.",
                    "Review pricing or product offerings to improve perceived value.",
                ],
            },

            Promotions: {
                strength: [
                    "Maintain promotions receiving positive feedback.",
                    "Track customer engagement with promotional offers.",
                    "Continue communicating promotion terms clearly.",
                ],
                improvement: [
                    "Review the clarity of promotional terms.",
                    "Evaluate customer satisfaction with existing offers.",
                    "Adjust promotions based on customer feedback.",
                ],
            },
        },
    },

    // ========================================
    // AMBIENCE
    // ========================================

    Ambience: {
        fallback: {
            strength: [
                "Maintain the current dining environment.",
                "Preserve environmental features customers appreciate.",
                "Continue monitoring ambience-related satisfaction.",
            ],
            improvement: [
                "Review recurring complaints about the dining environment.",
                "Inspect the affected dining areas.",
                "Monitor customer feedback after environmental improvements.",
            ],
        },

        subcategories: {
            Atmosphere: {
                strength: [
                    "Preserve the atmosphere customers appreciate.",
                    "Maintain consistent environmental standards.",
                    "Monitor customer satisfaction with the dining experience.",
                ],
                improvement: [
                    "Review lighting, music, and overall dining atmosphere.",
                    "Identify environmental factors causing dissatisfaction.",
                    "Evaluate customer feedback after making adjustments.",
                ],
            },

            Cleanliness: {
                strength: [
                    "Maintain current cleaning standards.",
                    "Continue scheduled cleanliness inspections.",
                    "Document effective cleaning procedures.",
                ],
                improvement: [
                    "Review cleaning schedules and responsibilities.",
                    "Increase inspections of frequently used areas.",
                    "Introduce a documented cleanliness checklist.",
                ],
            },

            "Noise Level": {
                strength: [
                    "Maintain comfortable sound levels.",
                    "Monitor noise during busy periods.",
                    "Preserve quiet dining areas where appropriate.",
                ],
                improvement: [
                    "Identify major sources of excessive noise.",
                    "Review music volume and seating arrangements.",
                    "Evaluate practical noise reduction measures.",
                ],
            },

            Comfort: {
                strength: [
                    "Maintain comfortable seating arrangements.",
                    "Continue monitoring indoor environmental conditions.",
                    "Preserve seating areas receiving positive feedback.",
                ],
                improvement: [
                    "Inspect seating comfort and available space.",
                    "Review ventilation and indoor temperature.",
                    "Adjust seating arrangements where necessary.",
                ],
            },

            Decoration: {
                strength: [
                    "Maintain decorative features customers appreciate.",
                    "Preserve the consistency of interior design.",
                    "Conduct regular maintenance of decorative elements.",
                ],
                improvement: [
                    "Review interior design and lighting concerns.",
                    "Inspect damaged or outdated decorative elements.",
                    "Prioritize improvements based on recurring feedback.",
                ],
            },
        },
    },

    // ========================================
    // FACILITIES
    // ========================================

    Facilities: {
        fallback: {
            strength: [
                "Maintain current facility standards.",
                "Continue regular facility inspections.",
                "Monitor customer satisfaction with available facilities.",
            ],
            improvement: [
                "Inspect facilities receiving recurring complaints.",
                "Review maintenance schedules.",
                "Prioritize repairs based on customer impact.",
            ],
        },

        subcategories: {
            Parking: {
                strength: [
                    "Maintain accessible parking arrangements.",
                    "Preserve clear parking signage.",
                    "Monitor parking availability during peak hours.",
                ],
                improvement: [
                    "Review parking availability during busy periods.",
                    "Improve parking signage and customer guidance.",
                    "Evaluate alternative parking arrangements.",
                ],
            },

            Restroom: {
                strength: [
                    "Maintain restroom cleanliness and supplies.",
                    "Continue scheduled restroom inspections.",
                    "Monitor restroom-related customer satisfaction.",
                ],
                improvement: [
                    "Increase restroom cleaning and inspection frequency.",
                    "Inspect restroom equipment and available supplies.",
                    "Establish a restroom maintenance checklist.",
                ],
            },

            Internet: {
                strength: [
                    "Maintain reliable customer internet access.",
                    "Monitor network performance.",
                    "Continue providing clear connection instructions.",
                ],
                improvement: [
                    "Inspect Wi-Fi coverage and connection stability.",
                    "Review network capacity during peak hours.",
                    "Improve customer internet access instructions.",
                ],
            },

            Accessibility: {
                strength: [
                    "Maintain accessible entrances and pathways.",
                    "Continue inspecting accessibility features.",
                    "Monitor feedback from customers with accessibility needs.",
                ],
                improvement: [
                    "Inspect entrances and pathways for accessibility barriers.",
                    "Review accessibility signage and available facilities.",
                    "Evaluate improvements with relevant accessibility requirements.",
                ],
            },

            Location: {
                strength: [
                    "Maintain accurate location information.",
                    "Promote convenient access routes.",
                    "Continue monitoring location-related feedback.",
                ],
                improvement: [
                    "Review customer difficulties reaching the location.",
                    "Improve online directions and location information.",
                    "Evaluate signage and available transport options.",
                ],
            },
        },
    },
};