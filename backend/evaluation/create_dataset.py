import json
from pathlib import Path
from collections import Counter


OUTPUT_PATH = (
    Path(__file__).resolve().parent
    / "evaluation_dataset.json"
)

dataset = []


def aspect(
    target,
    category,
    subcategory,
    sentiment,
    aspect_type="explicit"
):
    return {
        "target": target,
        "category": category,
        "subcategory": subcategory,
        "sentiment": sentiment,
        "aspectType": aspect_type
    }


def add(group, review, *aspects):

    expected_aspects = []

    for item in aspects:

        target = item["target"]

        if review.count(target) != 1:
            raise ValueError(
                f"Target must occur exactly once: {target}"
            )

        start = review.index(target)
        end = start + len(target)

        expected_aspects.append({
            **item,
            "start": start,
            "end": end
        })

    expected_aspects.sort(
        key=lambda item: item["start"]
    )

    dataset.append({
        "id": f"E{len(dataset) + 1:03d}",
        "group": group,
        "review": review,
        "expected_aspects": expected_aspects
    })


# ==================================================
# GROUP 1: EXPLICIT SINGLE ASPECT (20)
# ==================================================

g = "explicit_single"

add(g, "The soup was excessively salty.",
    aspect("soup", "Food", "Taste", "negative"))

add(g, "The burger was cooked perfectly.",
    aspect("burger", "Food", "Quality", "positive"))

add(g, "The waiter was extremely polite.",
    aspect("waiter", "Service", "Staff Attitude", "positive"))

add(g, "The prices were surprisingly affordable.",
    aspect("prices", "Price", "Affordability", "positive"))

add(g, "The atmosphere was peaceful.",
    aspect("atmosphere", "Ambience", "Noise Level", "positive"))

add(g, "The restroom was disgusting.",
    aspect("restroom", "Facilities", "Restroom", "negative"))

add(g, "The parking lot was convenient.",
    aspect("parking lot", "Facilities", "Parking", "positive"))

add(g, "The chicken was completely raw.",
    aspect("chicken", "Food", "Quality", "negative"))

add(g, "The pasta was bland.",
    aspect("pasta", "Food", "Taste", "negative"))

add(g, "The service was incredibly fast.",
    aspect("service", "Service", "Waiting Time", "positive"))

add(g, "The seating was uncomfortable.",
    aspect("seating", "Ambience", "Comfort", "negative"))

add(g, "The decor looked outdated.",
    aspect("decor", "Ambience", "Decoration", "negative"))

add(g, "The wifi worked perfectly.",
    aspect("wifi", "Facilities", "Internet", "positive"))

add(g, "The salad contained fresh vegetables.",
    aspect("salad", "Food", "Freshness", "positive"))

add(g, "The portion was generous.",
    aspect("portion", "Food", "Portion Size", "positive"))

add(g, "The reservation was confirmed.",
    aspect("reservation", "Service", "Reservation", "neutral"))

add(g, "The menu is available in English.",
    aspect("menu", "Food", "Menu Variety", "neutral"))

add(g, "The bill was printed on paper.",
    aspect("bill", "Price", "Affordability", "neutral"))

add(g, "The location is on the second floor.",
    aspect("location", "Facilities", "Location", "neutral"))

add(g, "The coffee was lukewarm.",
    aspect("coffee", "Food", "Temperature", "negative"))


# ==================================================
# GROUP 2: EXPLICIT MULTIPLE ASPECTS (15)
# ==================================================

g = "explicit_multiple"

add(g, "The pizza was tasty and the staff were helpful.",
    aspect("pizza", "Food", "Taste", "positive"),
    aspect("staff", "Service", "Staff Attitude", "positive"))

add(g, "The steak was burnt and the prices were expensive.",
    aspect("steak", "Food", "Quality", "negative"),
    aspect("prices", "Price", "Affordability", "negative"))

add(g, "The service was quick and the seating was comfortable.",
    aspect("service", "Service", "Waiting Time", "positive"),
    aspect("seating", "Ambience", "Comfort", "positive"))

add(g, "The soup was cold and the restroom was filthy.",
    aspect("soup", "Food", "Temperature", "negative"),
    aspect("restroom", "Facilities", "Restroom", "negative"))

add(g, "The decor was beautiful and the waiter was friendly.",
    aspect("decor", "Ambience", "Decoration", "positive"),
    aspect("waiter", "Service", "Staff Attitude", "positive"))

add(g, "The pasta was greasy and the service was slow.",
    aspect("pasta", "Food", "Quality", "negative"),
    aspect("service", "Service", "Waiting Time", "negative"))

add(g, "The parking was easy and the wifi was reliable.",
    aspect("parking", "Facilities", "Parking", "positive"),
    aspect("wifi", "Facilities", "Internet", "positive"))

add(g, "The dessert was delicious and the price was reasonable.",
    aspect("dessert", "Food", "Taste", "positive"),
    aspect("price", "Price", "Affordability", "positive"))

add(g, "The chicken was undercooked and the atmosphere was noisy.",
    aspect("chicken", "Food", "Quality", "negative"),
    aspect("atmosphere", "Ambience", "Noise Level", "negative"))

add(g, "The table was dirty and the manager was rude.",
    aspect("table", "Ambience", "Cleanliness", "negative"),
    aspect("manager", "Service", "Staff Attitude", "negative"))

add(g, "The rice was fresh and the employees were attentive.",
    aspect("rice", "Food", "Freshness", "positive"),
    aspect("employees", "Service", "Staff Attitude", "positive"))

add(g, "The reservation was recorded and the bill was printed.",
    aspect("reservation", "Service", "Reservation", "neutral"),
    aspect("bill", "Price", "Affordability", "neutral"))

add(g, "The soup was hot and the waiter was professional.",
    aspect("soup", "Food", "Temperature", "positive"),
    aspect("waiter", "Service", "Staff Attitude", "positive"))

add(g, "The portions were tiny and the chairs were uncomfortable.",
    aspect("portions", "Food", "Portion Size", "negative"),
    aspect("chairs", "Ambience", "Comfort", "negative"))

add(g, "The burger was delicious and the interior was modern.",
    aspect("burger", "Food", "Taste", "positive"),
    aspect("interior", "Ambience", "Decoration", "positive"))


# ==================================================
# GROUP 3: SEMANTIC CONTEXT (15)
# ==================================================

g = "semantic_context"

add(g, "The steak felt like chewing leather.",
    aspect("steak", "Food", "Quality", "negative"))

add(g, "The soup had already lost all its heat.",
    aspect("soup", "Food", "Temperature", "negative"))

add(g, "The service seemed to take half the evening.",
    aspect("service", "Service", "Waiting Time", "negative"))

add(g, "The atmosphere made everyone raise their voices.",
    aspect("atmosphere", "Ambience", "Noise Level", "negative"))

add(g, "The meal could hardly satisfy a child.",
    aspect("meal", "Food", "Portion Size", "negative"))

add(g, "The chicken had a strange rubber-like texture.",
    aspect("chicken", "Food", "Quality", "negative"))

add(g, "The pizza had an impressive balance of herbs.",
    aspect("pizza", "Food", "Taste", "positive"))

add(g, "The service was completed in record time.",
    aspect("service", "Service", "Waiting Time", "positive"))

add(g, "The atmosphere felt like a library.",
    aspect("atmosphere", "Ambience", "Noise Level", "neutral"))

add(g, "The food surpassed everything I had imagined.",
    aspect("food", "Food", "General", "positive"))

add(g, "The service met all my expectations.",
    aspect("service", "Service", "General", "positive"))

add(g, "The atmosphere made me feel at home.",
    aspect("atmosphere", "Ambience", "Comfort", "positive"))

add(g, "The bread seemed to have been baked days ago.",
    aspect("bread", "Food", "Freshness", "negative"))

add(g, "The dessert tasted overwhelmingly of sugar.",
    aspect("dessert", "Food", "Taste", "negative"))

add(g, "The meal left me completely satisfied.",
    aspect("meal", "Food", "General", "positive"))


# ==================================================
# GROUP 4: IMPLICIT ASPECTS (20)
# ==================================================

g = "implicit"

add(g, "We waited for 70 minutes before anyone helped us.",
    aspect("waited for 70 minutes", "Service",
           "Waiting Time", "negative", "implicit"))

add(g, "We waited for five minutes and that was fine.",
    aspect("waited for five minutes", "Service",
           "Waiting Time", "neutral", "implicit"))

add(g, "It cost us a fortune for such an ordinary experience.",
    aspect("cost", "Price", "Affordability", "negative"))

add(g, "Definitely worth every penny we spent.",
    aspect("worth every penny", "Price",
           "Value for Money", "positive", "implicit"))

add(g, "Everything was cooked to perfection.",
    aspect("cooked to perfection", "Food",
           "Quality", "positive", "implicit"))

add(g, "It was too tough to eat without a knife.",
    aspect("too tough to eat", "Food",
           "Quality", "negative", "implicit"))

add(g, "We couldn't hear each other at all.",
    aspect("couldn't hear each other", "Ambience",
           "Noise Level", "negative", "implicit"))

add(g, "There was nowhere to sit during our visit.",
    aspect("nowhere to sit", "Ambience",
           "Comfort", "negative", "implicit"))

add(g, "I left feeling still hungry after eating.",
    aspect("still hungry after eating", "Food",
           "Portion Size", "negative", "implicit"))

add(g, "Everything was served lukewarm.",
    aspect("served lukewarm", "Food",
           "Temperature", "negative", "implicit"))

add(g, "It was far too salty for me.",
    aspect("too salty", "Food",
           "Taste", "negative", "implicit"))

add(g, "It completely lacked flavor.",
    aspect("flavor", "Food", "Taste", "negative"))

add(g, "They made us stand outside for an hour.",
    aspect("stand outside for an hour", "Service",
           "Waiting Time", "negative", "implicit"))

add(g, "We had to shout just to communicate.",
    aspect("shout just to communicate", "Ambience",
           "Noise Level", "negative", "implicit"))

add(g, "I needed another helping to feel full.",
    aspect("needed another helping", "Food",
           "Portion Size", "negative", "implicit"))

add(g, "My wallet was crying by the end.",
    aspect("My wallet was crying", "Price",
           "Affordability", "negative", "implicit"))

add(g, "Nobody acknowledged us when we arrived.",
    aspect("Nobody acknowledged us", "Service",
           "Staff Attitude", "negative", "implicit"))

add(g, "Everything arrived quickly after we sat down.",
    aspect("arrived quickly", "Service",
           "Waiting Time", "positive", "implicit"))

add(g, "It was barely warm by the time we received it.",
    aspect("barely warm", "Food",
           "Temperature", "negative", "implicit"))

add(g, "There was not enough room to move comfortably.",
    aspect("not enough room to move", "Ambience",
           "Comfort", "negative", "implicit"))


# ==================================================
# GROUP 5: MIXED SENTIMENT (15)
# ==================================================

g = "mixed_sentiment"

add(g, "The soup was delicious but the waiter was rude.",
    aspect("soup", "Food", "Taste", "positive"),
    aspect("waiter", "Service", "Staff Attitude", "negative"))

add(g, "The service was slow but the dessert was excellent.",
    aspect("service", "Service", "Waiting Time", "negative"),
    aspect("dessert", "Food", "Menu Items", "positive"))

add(g, "The prices were high but the staff were welcoming.",
    aspect("prices", "Price", "Affordability", "negative"),
    aspect("staff", "Service", "Staff Attitude", "positive"))

add(g, "The chicken was burnt but the atmosphere was peaceful.",
    aspect("chicken", "Food", "Quality", "negative"),
    aspect("atmosphere", "Ambience", "Noise Level", "positive"))

add(g, "The pizza was tasty but the restroom was dirty.",
    aspect("pizza", "Food", "Taste", "positive"),
    aspect("restroom", "Facilities", "Restroom", "negative"))

add(g, "The seating was comfortable but the service was terrible.",
    aspect("seating", "Ambience", "Comfort", "positive"),
    aspect("service", "Service", "General", "negative"))

add(g, "The parking was difficult but the coffee was delicious.",
    aspect("parking", "Facilities", "Parking", "negative"),
    aspect("coffee", "Food", "Taste", "positive"))

add(g, "The pasta was bland but it was worth every penny.",
    aspect("pasta", "Food", "Taste", "negative"),
    aspect("worth every penny", "Price",
           "Value for Money", "positive", "implicit"))

add(g, "We waited for 90 minutes but the steak was amazing.",
    aspect("waited for 90 minutes", "Service",
           "Waiting Time", "negative", "implicit"),
    aspect("steak", "Food", "Menu Items", "positive"))

add(g, "The food was fresh but we couldn't hear each other.",
    aspect("food", "Food", "Freshness", "positive"),
    aspect("couldn't hear each other", "Ambience",
           "Noise Level", "negative", "implicit"))

add(g, "The decor was modern but the wifi was unreliable.",
    aspect("decor", "Ambience", "Decoration", "positive"),
    aspect("wifi", "Facilities", "Internet", "negative"))

add(g, "The burger was cold but the employees were helpful.",
    aspect("burger", "Food", "Temperature", "negative"),
    aspect("employees", "Service", "Staff Attitude", "positive"))

add(g, "The meal was excellent but there was nowhere to sit.",
    aspect("meal", "Food", "General", "positive"),
    aspect("nowhere to sit", "Ambience",
           "Comfort", "negative", "implicit"))

add(g, "The price was reasonable but the portions were tiny.",
    aspect("price", "Price", "Affordability", "positive"),
    aspect("portions", "Food", "Portion Size", "negative"))

add(g, "The reservation was confirmed but the service was awful.",
    aspect("reservation", "Service", "Reservation", "neutral"),
    aspect("service", "Service", "General", "negative"))


# ==================================================
# GROUP 6: AMBIGUOUS CONTEXT (5)
# ==================================================

g = "ambiguous_context"

add(g, "The soup was cold and unpleasantly salty.",
    aspect("soup", "Food", "Menu Items", "negative"))

add(g, "The chicken was greasy and tasteless.",
    aspect("chicken", "Food", "Menu Items", "negative"))

add(g, "The service was slow and unfriendly.",
    aspect("service", "Service", "General", "negative"))

add(g, "The atmosphere was noisy and cramped.",
    aspect("atmosphere", "Ambience", "Atmosphere", "negative"))

add(g, "The meal was burnt and stale.",
    aspect("meal", "Food", "General", "negative"))


# ==================================================
# GROUP 7: NO ASPECT / FALSE POSITIVE (10)
# ==================================================

g = "no_aspect"

add(g, "I visited this place yesterday.")

add(g, "We came here on Saturday.")

add(g, "I will remember this experience.")

add(g, "My friend recommended this place.")

add(g, "I took several photographs.")

add(g, "This was our first visit.")

add(g, "We celebrated our anniversary here.")

add(g, "My phone was barely warm after charging.")

add(g, "We waited for 20 minutes at the bus stop.")

add(g, "The chicken crossed the road outside.")


# ==================================================
# VALIDATION AND EXPORT
# ==================================================

assert len(dataset) == 100

for item in dataset:

    for expected in item["expected_aspects"]:

        start = expected["start"]
        end = expected["end"]

        assert (
            item["review"][start:end]
            == expected["target"]
        )


with open(
    OUTPUT_PATH,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        dataset,
        file,
        ensure_ascii=False,
        indent=2
    )


all_aspects = [
    expected
    for item in dataset
    for expected in item["expected_aspects"]
]

print("=" * 60)
print("EVALUATION DATASET CREATED")
print("=" * 60)

print(f"Output: {OUTPUT_PATH}")
print(f"Total Reviews: {len(dataset)}")
print(f"Total Aspects: {len(all_aspects)}")

print("\nReview Groups:")

for name, count in Counter(
    item["group"] for item in dataset
).items():
    print(f"  {name}: {count}")

print("\nAspect Types:")

for name, count in Counter(
    item["aspectType"] for item in all_aspects
).items():
    print(f"  {name}: {count}")

print("\nSentiment Distribution:")

for name, count in Counter(
    item["sentiment"] for item in all_aspects
).items():
    print(f"  {name}: {count}")

print("\nCategory Distribution:")

for name, count in Counter(
    item["category"] for item in all_aspects
).items():
    print(f"  {name}: {count}")

print("\nAll offset validations passed.")