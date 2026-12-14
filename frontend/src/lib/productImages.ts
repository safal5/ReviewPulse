

const SKU_PHOTOS: Record<string, string> = {
  "PROD-001": "/products/PROD-001.jpg",
  "PROD-002":
    "https://images.unsplash.com/photo-1525004277915-9e455d05ca5d?auto=format&fit=crop&w=900&q=80",
  "PROD-003":
    "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=900&q=80",
  "PROD-004":
    "https://images.unsplash.com/photo-1512221684154-3a1f36dac982?auto=format&fit=crop&w=900&q=80",
  "PROD-005": "/products/PROD-007.jpg",
  "PROD-006":
    "https://images.unsplash.com/photo-1532288922150-c04819be02b4?auto=format&fit=crop&w=900&q=80",
  "PROD-007":
    "https://upload.wikimedia.org/wikipedia/commons/6/68/Lingbao_JIGUANSHI_Mechanical_Gaming_Keyboard.jpg",
  "PROD-008":
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Front_Load_Washing_Machine.jpg/960px-Front_Load_Washing_Machine.jpg",
  "PROD-009":
    "https://upload.wikimedia.org/wikipedia/commons/4/48/Xiaomi_robot_vacuum.jpg",
  "PROD-010":
    "https://upload.wikimedia.org/wikipedia/commons/e/eb/Xiaomi_Smart_Air_Purifier_2S.jpg",
  "PROD-011":
    "https://buyabans.com/cdn-cgi/imagedelivery/OgVIyabXh1YHxwM0lBwqgA/product/16116/QadsneERoUilCMIN6g2Yf4LldqoCrlGBIQNOUVHu.webp/public",
  "PROD-012": "/products/PROD-005.jpg",
  "PROD-013":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV8YaUZWO2jdfEJxlHGfgngGKM-1V5prp1U0m1nNEVzA&s",
  "PROD-014":
    "https://images.unsplash.com/photo-1540590889710-8db1b8e6f536?auto=format&fit=crop&w=900&q=80",
  "PROD-015":
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Japanese_vacuum_flask.jpg/960px-Japanese_vacuum_flask.jpg",
  "PROD-016":
    "https://images.unsplash.com/photo-1511499271651-073325718d90?auto=format&fit=crop&w=900&q=80",
  "PROD-017":
    "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=900&q=80",
  "PROD-018":
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  "PROD-019":
    "https://images.unsplash.com/photo-1523469202498-5aca1ea1184b?auto=format&fit=crop&w=900&q=80",
  "PROD-020":
    "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=80",
  "PROD-021":
    "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?auto=format&fit=crop&w=900&q=80",
  "PROD-022": "/products/PROD-006.jpg",
  "PROD-023":
    "https://images.unsplash.com/photo-1638536535079-878c091b6415?auto=format&fit=crop&w=900&q=80",
  "PROD-024":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQriCPiebgSs1w8ceqm1r1Qp-JMCw5i98B1w8KOjmEs7Q&s",
  "PROD-025":
    "https://images.pexels.com/photos/4219135/pexels-photo-4219135.jpeg?auto=compress&cs=tinysrgb&w=900",
  "PROD-026":
    "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=900&q=80",
  "PROD-027":
    "https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?auto=format&fit=crop&w=900&q=80",
  "PROD-028": "/products/PROD-002.jpg",
  "PROD-029":
    "https://images.unsplash.com/photo-1593030019566-d681b01e877f?auto=format&fit=crop&w=900&q=80",
  "PROD-030":
    "https://upload.wikimedia.org/wikipedia/commons/2/23/Huachang_Shaver_HC-6800_-_Beard_Trimmer-1796.jpg",
  "PROD-031":
    "https://images.unsplash.com/photo-1741896135490-4062a3b21abf?auto=format&fit=crop&w=900&q=80",
  "PROD-032":
    "https://upload.wikimedia.org/wikipedia/commons/f/f4/Dog_sleeping_in_a_dog_bed.JPG",
  "PROD-033":
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80",
  "PROD-034":
    "https://images.unsplash.com/photo-1515755694157-7dc1e21f5fc2?auto=format&fit=crop&w=900&q=80",
  "PROD-035":
    "https://upload.wikimedia.org/wikipedia/commons/5/5c/Cordless_Drill_-_unbranded.jpg",
  "PROD-036":
    "https://upload.wikimedia.org/wikipedia/commons/e/e7/Dashcam_recording_a_road.jpg",
};

export function resolveProductPhoto({
  productId,
  imageUrl,
}: {
  productId: string;
  imageUrl?: string | null;
}): string | null {
  if (imageUrl && imageUrl.trim().length > 0) {
    return imageUrl;
  }

  const bySku = SKU_PHOTOS[productId.toUpperCase()];
  if (bySku) {
    return bySku;
  }
  return null;
}
