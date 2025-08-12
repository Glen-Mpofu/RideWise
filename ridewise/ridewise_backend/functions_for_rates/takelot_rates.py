import sys
def calculate_takealot_rate(weight_kg, length_cm, width_cm, height_cm):
    base_delivery_fee = 50  # Base delivery fee
    light_weight_limit = 3   # Lowered from 7 kg
    heavy_weight_limit = 10  # Lowered from 25 kg
    bulky_size_limit = 100000   # Lowered from 200000 cm³
    extra_bulky_size_limit = 200000  # Lowered from 545000 cm³
    delivery_surcharge = 200  # R surcharge for bulky/extra bulky items
    heavy_item_surcharge = 100  # R surcharge for heavy items

    volumetric_size = length_cm * width_cm * height_cm
    total_cost = base_delivery_fee

    if volumetric_size > extra_bulky_size_limit:
        total_cost += delivery_surcharge
    elif volumetric_size > bulky_size_limit:
        total_cost += delivery_surcharge

    if weight_kg > heavy_weight_limit:
        total_cost += heavy_item_surcharge

    return total_cost

if __name__ == "__main__":
    if len(sys.argv) != 5:
        print("Usage: python takelot_shipping.py <weight_kg> <length_cm> <width_cm> <height_cm>")
        sys.exit(1)

    weight = float(sys.argv[1])
    length = float(sys.argv[2])
    width = float(sys.argv[3])
    height = float(sys.argv[4])

    total_cost = calculate_takealot_rate(weight, length, width, height)
    print(total_cost)  # Only output the number
