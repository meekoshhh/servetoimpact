// Zeffy's form brings about 9 MB of its own scripts and cookies. A lazy frame inside a closed <details> is not fetched, so donors load it by opening it.
export default function DonateForm() {
  return (
    <details className="form">
      <summary><span className="pill">Open the donation form</span><small>Give once or every month. The form opens right here and is run by Zeffy, the service that handles our donations.</small></summary>
      <iframe title="Donation form, powered by Zeffy" src="https://www.zeffy.com/embed/donation-form/donate-to-make-a-difference-11954" loading="lazy" allow="payment" />
    </details>
  );
}
