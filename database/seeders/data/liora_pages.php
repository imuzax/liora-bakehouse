<?php

/**
 * Courtyard cafe pages. Plain operational copy, stored as HTML the storefront already allows.
 *
 * @return list<array<string, mixed>>
 */
return [
    [
        'title' => 'About',
        'slug' => 'about',
        'type' => 'page',
        'excerpt' => 'The open courtyard on North Main Road, and what comes out of the oven.',
        'content' => <<<'HTML'
<p>Liora is an open courtyard cafe at 14 North Main Road, Viman Nagar, Pune. The oven is inside. The tables are outside, on stone, under a neem. Bread goes in before the lane is busy. Pastry follows. Cakes are finished through the afternoon, and the lights come on after six.</p>
<p>The gate is open Tuesday to Sunday, 7:30 to 22:30. Courtyard tables are set from 8. Monday the oven is cold and the gate stays shut. An order placed on Monday is baked on Tuesday morning.</p>
<h2>On the counter</h2>
<ul>
<li>Bread. Seeded boules, a scored country loaf, a sandwich loaf, and baguettes. Sizes are on the product page.</li>
<li>Butter pastry and cinnamon rolls, baked in the morning and sold until they are gone.</li>
<li>Whole cakes, slices, a berry pie, brownies, cookies, and macarons.</li>
<li>Coffee, iced latte, and chai, made when you order them. A bag of beans if you want the same coffee at home.</li>
</ul>
<h2>If you want it held</h2>
<p>Call the gate and ask them to keep a loaf or a cake. If it is still on the table, they hold it the same day. Celebration cakes need a day’s notice, and the page says so before you pay.</p>
HTML,
        'is_published' => true,
        'show_in_footer' => true,
        'sort_order' => 0,
        'meta_title' => 'About Liora',
        'meta_description' => 'Liora is an open courtyard cafe at 14 North Main Road, Viman Nagar, Pune. Bread, pastry, cakes, and coffee.',
    ],
    [
        'title' => 'Pickup & delivery',
        'slug' => 'shipping',
        'type' => 'page',
        'excerpt' => 'Courtyard pickup, Pune delivery, and what can come back.',
        'content' => <<<'HTML'
<h2>Pickup</h2>
<p>Most orders are ready the same day after 11:00, earlier if you only want bread. Choose pickup at checkout and collect from the North Main Road gate. Bring the order number.</p>
<h2>Delivery in Pune</h2>
<ul>
<li>₹79 when the order is under ₹1,499.</li>
<li>Free once the order is ₹1,499 or more.</li>
<li>DAWN10 takes 10% off when the cart is over ₹699, up to ₹400. SUNDAY400 takes ₹400 off orders over ₹1,800. One code on an order.</li>
</ul>
<p>We deliver across Pune, including Viman Nagar, Kalyani Nagar, Koregaon Park, and Kharadi. Morning bread leaves with the first round. Cakes go out after they are finished, usually from noon. We do not ship pastry overnight to other cities. It would not arrive as it left the oven.</p>
<h2>Returns</h2>
<p>Fresh bread, pastry, cakes, slices, and drinks are final sale. They are made to be eaten the day they leave the cafe. If a cake arrives damaged, send a photo and the order number the same day and we replace it or refund it.</p>
<p>Sealed macaron boxes and coffee beans can come back within 7 days if the seal is unbroken. Write to the cafe with the order number.</p>
<h2>How you can pay</h2>
<p>Cash on delivery, UPI, or bank transfer. You choose at checkout. The UPI id and the account details are on that page.</p>
HTML,
        'is_published' => true,
        'show_in_footer' => true,
        'sort_order' => 1,
        'meta_title' => 'Pickup & delivery | Liora',
        'meta_description' => 'Pickup at the Viman Nagar gate. ₹79 Pune delivery, free over ₹1,499. Fresh bakes are final sale.',
    ],
    [
        'title' => 'FAQs',
        'slug' => 'faqs',
        'type' => 'page',
        'excerpt' => 'Hours, delivery, DAWN10, and cakes.',
        'content' => <<<'HTML'
<h2>The courtyard</h2>
<details>
<summary>When are you open?</summary>
<p>Tuesday to Sunday, 7:30 to 22:30. Monday the cafe is closed. Tables are set from 8. String lights come on at 18:30. Last coffee is 22:00. Cakes are on the stand from late morning.</p>
</details>
<details>
<summary>Do you take a table?</summary>
<p>There are twenty-four tables under the neem and eight seats inside if it rains. They are not reserved for coffee. Larger parties, offices, and weddings go through the catering form.</p>
</details>
<h2>Orders</h2>
<details>
<summary>Do you deliver outside Pune?</summary>
<p>No. Pickup is at the Viman Nagar gate, and delivery stays inside Pune so the bread is still warm enough to matter.</p>
</details>
<details>
<summary>How much is delivery?</summary>
<p>₹79 on orders under ₹1,499. Free once the order crosses that.</p>
</details>
<details>
<summary>Can I return a loaf?</summary>
<p>Fresh food is final sale. Sealed macaron boxes and coffee beans can come back within 7 days if they are unopened. A damaged cake is replaced or refunded the same day.</p>
</details>
<details>
<summary>What does DAWN10 do?</summary>
<p>10% off when the order is over ₹699, up to ₹400 off. Enter it in the basket. One code on an order.</p>
</details>
<details>
<summary>I need a cake for a party.</summary>
<p>Order a whole cake from the menu, or use the catering form for several cakes, a pastry tray, and a time. Give us at least a day.</p>
</details>
<details>
<summary>How do I ask about an order I already placed?</summary>
<p>Sign in and open the order. Then use the contact form and put the order number in the subject.</p>
</details>
HTML,
        'is_published' => true,
        'show_in_footer' => true,
        'sort_order' => 2,
        'meta_title' => 'FAQs | Liora',
        'meta_description' => 'Hours, Pune delivery, DAWN10, and how cake orders work at the Viman Nagar courtyard.',
    ],
    [
        'title' => 'Support',
        'slug' => 'support',
        'type' => 'page',
        'excerpt' => 'Orders, a damaged cake, and how to reach the cafe.',
        'content' => <<<'HTML'
<p>If the order is already placed, sign in and open it. You will see the address, the amount, and what you bought. If something is wrong, write to the cafe with that order number.</p>
<h2>Where to go</h2>
<ul>
<li><a href="/account/orders">Your orders</a>, once you are signed in.</li>
<li><a href="/page/shipping">Pickup, delivery, and returns</a>.</li>
<li><a href="/page/faqs">Short answers</a> on hours, DAWN10, and cakes.</li>
<li><a href="/contact">Write to the cafe</a> when none of that covers it.</li>
<li><a href="/bulk-orders">Catering</a> for an office, a wedding, or a large tray.</li>
</ul>
<h2>Courtyard hours</h2>
<p>Tuesday to Sunday, 7:30 to 22:30. Monday the gate is shut. A message sent on Monday is read on Tuesday morning.</p>
HTML,
        'is_published' => true,
        'show_in_footer' => true,
        'sort_order' => 3,
        'meta_title' => 'Support | Liora',
        'meta_description' => 'Help with an order or a cake. Call the Viman Nagar courtyard or write to Liora.',
    ],
    [
        'title' => 'How the dough starts',
        'slug' => 'how-the-dough-starts',
        'type' => 'post',
        'excerpt' => 'The levain is fed at night. The first loaf is out before eight.',
        'content' => <<<'HTML'
<p>The levain is fed when the lane on North Main Road goes quiet. By four the dough is on the bench. By seven the first boule is out, and the baguettes follow it onto the courtyard table.</p>
<p>Pastry is laminated the day before, so the butter is already in the layers when the oven is hot. Cinnamon rolls are proofed in the morning and glazed while they are still warm. If you want one, come before noon. We do not bake a second tray just to fill the case.</p>
<p>Cakes are a different clock. Sponge is baked in the late morning, filled after it cools, and set on the stand once the crumb has settled. A celebration cake ordered today is for tomorrow, unless the board still has one your size. The string lights go up at half past six, and the last coffee is poured at ten.</p>
HTML,
        'is_published' => true,
        'show_in_footer' => true,
        'sort_order' => 4,
        'meta_title' => 'How the dough starts | Liora',
        'meta_description' => 'A short note on the night levain, the morning pastry, and when the courtyard lights come on.',
    ],
];
