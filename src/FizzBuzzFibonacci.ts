import { FizzBuzz } from './FizzBuzz';
import { FibonacciSequence } from './FibonacciSequence';

/**
 * FizzBuzzFibonacci class
 * Combines FizzBuzz and Fibonacci sequences
 * Generates a Fibonacci sequence but substitutes values with FizzBuzz phrases based on divisibility
 */
export class FizzBuzzFibonacci {
  private fizzBuzz: FizzBuzz;
  private fibonacci: FibonacciSequence;

  /**
   * Constructor
   * @param x - The position in the Fibonacci sequence
   * @param y - The first offset for Fibonacci (default: 1)
   * @param z - The second offset for Fibonacci (default: 2)
   * @param divisor1 - First divisor for FizzBuzz (default: 3)
   * @param divisor2 - Second divisor for FizzBuzz (default: 5)
   * @param phrase1 - Phrase for divisor1 matches (default: "fizz")
   * @param phrase2 - Phrase for divisor2 matches (default: "buzz")
   */
  constructor(
    x: number,
    y: number = 1,
    z: number = 2,
    divisor1: number = 3,
    divisor2: number = 5,
    phrase1: string = "fizz",
    phrase2: string = "buzz"
  ) {
    this.fibonacci = new FibonacciSequence(x, y, z);
    this.fizzBuzz = new FizzBuzz(divisor1, divisor2, phrase1, phrase2);
  }

  /**
   * Generate the combined sequence
   * Returns Fibonacci numbers, but replaces them with FizzBuzz phrases where applicable
   * @returns Array of strings/numbers representing the sequence
   */
  public generateSequence(): (string | number)[] {
    const fibSequence = this.fibonacci.getSequence();
    const result: (string | number)[] = [];

    for (const num of fibSequence) {
      const fizzBuzzResult = this.fizzBuzz.evaluate(num);
      // If FizzBuzz returns empty string, use the number itself
      result.push(fizzBuzzResult || num);
    }

    return result;
  }

  /**
   * Get formatted string representation of the sequence
   * @returns String like "1, 1, fizz, buzz, 8"
   */
  public getFormattedSequence(): string {
    const sequence = this.generateSequence();
    return sequence.join(', ');
  }

  /**
   * Get the parameters used for this combined sequence
   * @returns Object containing all configuration parameters
   */
  public getConfig(): {
    fibonacci: { x: number; y: number; z: number };
    fizzBuzz: { divisor1: number; divisor2: number; phrase1: string; phrase2: string };
  } {
    return {
      fibonacci: this.fibonacci.getParameters(),
      fizzBuzz: this.fizzBuzz.getConfig()
    };
  }
}
