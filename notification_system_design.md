# Stage 1: Priority Algorithm Design

The priority inbox algorithm is designed to present the most critical notifications to the user efficiently. It operates based on a two-tier sorting mechanism:

### 1. Weight-Based Sorting
Each notification is assigned a static weight based on its `Type`:
- **Placement**: Weight 3 (Highest Priority)
- **Result**: Weight 2
- **Event**: Weight 1 (Lowest Priority)

This ensures that critical information, such as placement updates, always surface above general events.

### 2. Recency Sorting
When two notifications have the same weight, the tie is broken by their `Timestamp`. The newer notification takes precedence. This keeps the inbox fresh and relevant.

### Maintaining the Top N Notifications Efficiently

As new notifications arrive, recalculating the entire list could become a bottleneck. To maintain the Top N notifications (e.g., 10, 15, or 20) efficiently, I would approach this by treating the notifications list as a priority queue. 

**My approach:**
Instead of re-sorting the entire dataset every time a new notification arrives, we can maintain a sorted array of size `N`. 
When a new notification comes in, we calculate its priority (weight and timestamp). 
We then compare it with the lowest priority notification currently in our top `N` list (which would be at the end of the array). 
If the new notification is more important, we perform a binary search to find its correct insertion index, insert it, and pop the last element off the array to keep the size at `N`. 

Alternatively, using a **Min-Heap of size N** is even more optimal for larger scales. We define the heap comparison based on our priority logic (lowest weight first, oldest timestamp first). For every new notification, if it's greater than the root of the Min-Heap, we replace the root and heapify down. This guarantees `O(log N)` insertion time, which is extremely fast and scales beautifully as the total number of notifications grows.
