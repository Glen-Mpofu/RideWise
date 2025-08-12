import sys

def calculate_postnet_shipping(weight_kg):
    base_price = 109
    extra_price_per_kg = 25
    max_weight = 500 #actual max weight is 30

    if weight_kg > max_weight:
        return f"Error: Weight exceeds the {max_weight}kg limit."

    if weight_kg <= 5:
        return f"Total cost: R{base_price}"
    
    extra_weight = weight_kg - 5
    extra_cost = extra_weight * extra_price_per_kg
    total_cost = base_price + extra_cost

    return f"Total cost: R{total_cost}"

if __name__ == '__main__':
    weight = float(sys.argv[1])
    result = calculate_postnet_shipping(weight)
    print(result)
