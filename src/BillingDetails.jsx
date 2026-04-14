export default function BillingDetails({ data }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Billing Details</h3>

      <p><b>Product:</b> {data.name}</p>
      <p><b>Quantity:</b> {data.qty}</p>
      <p><b>Unit Price:</b> {data.price}</p>
      <p><b>Total:</b> {data.total}</p>
    </div>
  );
}