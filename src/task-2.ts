export type CurrencyType = "USD" | "EUR" | "UAH";

interface Params {
  amount: number;
  currency: CurrencyType;
}

function convertCurrency({ amount, currency }: Params): void {
  console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 5, currency: "UAH" });

// Завдання:

// Типізуйте параметри функції дозволивши властивості currency лише одне із значень "USD", "EUR", "UAH".
// Типізуйте повернення функції.
