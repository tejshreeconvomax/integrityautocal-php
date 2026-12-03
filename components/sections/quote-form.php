<section id="contact" class="contact-panel">
    <div class="contact-panel__content">
        <p class="contact-panel__eyebrow">Contact us</p>
        <h2 class="contact-panel__title">REQUEST A <span>QUOTE.</span></h2>
        <p class="contact-panel__intro">Tell us about your vehicle and the service you need. We’ll follow up to discuss your options.</p>
        <dl class="contact-panel__details">
            <div><dt>Call</dt><dd><a href="tel:+13236888846">323-688-8846</a></dd></div>
            <div><dt>Hours</dt><dd>Mon – Sun · 9:00 AM – 6:00 PM</dd></div>
            <div><dt>Service areas</dt><dd>Redondo Beach · Hermosa Beach · Manhattan Beach · Palos Verdes · Torrance</dd></div>
        </dl>
    </div>
    <form id="contact-form" class="contact-panel__form">
        <h3>Contact us</h3>
        <div class="contact-panel__grid">
            <label for="quote-firstName">First name <span>*</span><input id="quote-firstName" name="firstName" type="text" autocomplete="given-name" placeholder="Enter first name" required></label>
            <label for="quote-lastName">Last name <span>*</span><input id="quote-lastName" name="lastName" type="text" autocomplete="family-name" placeholder="Enter last name" required></label>
            <label for="quote-email">Email <span>*</span><input id="quote-email" name="email" type="email" autocomplete="email" placeholder="Enter email address" required></label>
            <label for="quote-phone">Phone <span>*</span><input id="quote-phone" name="phone" type="tel" autocomplete="tel" placeholder="Enter phone number" required></label>
        </div>
        <fieldset class="contact-panel__services">
            <legend>Services – pick all that apply <span>*</span></legend>
            <div>
                <?php foreach (['Ceramic Coating', 'Paint Correction', 'Interior Detailing', 'Exterior Detailing', 'Window Tint', 'Marine Detail'] as $service): ?>
                    <button type="button" data-contact-panel-option aria-pressed="false"><?= e($service) ?></button>
                <?php endforeach; ?>
            </div>
        </fieldset>
        <div class="contact-panel__grid contact-panel__grid--vehicle">
            <label for="quote-year">Year<input id="quote-year" name="year" type="text" placeholder="Select year"></label>
            <label for="quote-make">Make<input id="quote-make" name="make" type="text" placeholder="Select make"></label>
            <label for="quote-model">Model<input id="quote-model" name="model" type="text" placeholder="Select model"></label>
        </div>
        <label class="contact-panel__details-input" for="vehicle-details">Tell us about the vehicle<textarea id="vehicle-details" name="details" rows="4" placeholder="Enter details about your vehicle…"></textarea></label>
        <p class="contact-panel__status" aria-live="polite"></p>
        <button type="submit" class="contact-panel__submit">Send request <span aria-hidden="true">→</span></button>
    </form>
</section>
