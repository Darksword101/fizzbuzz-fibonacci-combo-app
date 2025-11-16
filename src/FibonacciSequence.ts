/**
 * FibonacciSequence class
 * Generates Fibonacci sequences with customizable parameters
 * 
 * F(n) = F(n-y) + F(n-z)
 * Default: F(n) = F(n-1) + F(n-2) (classic Fibonacci)
 */
export class FibonacciSequence {
  private sequence: number[] = [];
  private x: number;
  private y: number;
  private z: number;

  /**
   * Constructor
   * @param x - The position in the sequence (required, must be > 0)
   * @param y - The first offset (default: 1)
   * @param z - The second offset (default: 2)
   */
  constructor(x: number, y: number = 1, z: number = 2) {
    if (x <= 0) {
      throw new Error('x must be greater than 0');
    }
    
    this.x = x;
    this.y = y;
    this.z = z;
  }

  /**
   * Get the value at position n in the sequence
   * If F(n-y) or F(n-z) doesn't exist, returns 1
   * @param n - The position in the sequence
   * @returns The value at position n
   */
  private getValueAt(n: number): number {
    if (n <= 0) {
      return 1; // If position doesn't exist, return 1
    }

    if (this.sequence[n - 1] !== undefined) {
      return this.sequence[n - 1];
    }

    // Check if both required previous positions exist
    const posY = n - this.y;
    const posZ = n - this.z;
    
    // If either position doesn't exist (<=0), F(n) = 1
    if (posY <= 0 || posZ <= 0) {
      this.sequence[n - 1] = 1;
      return 1;
    }

    // Calculate F(n) = F(n-y) + F(n-z)
    const prevY = this.getValueAt(posY);
    const prevZ = this.getValueAt(posZ);
    const value = prevY + prevZ;

    this.sequence[n - 1] = value;
    return value;
  }

  /**
   * Generate the complete sequence up to position x
   * @returns Array of numbers representing F(x) sequence
   */
  public generateSequence(): number[] {
    this.sequence = [];
    
    for (let i = 1; i <= this.x; i++) {
      this.getValueAt(i);
    }

    return this.sequence;
  }

  /**
   * Get the value at position x
   * @returns The value F(x)
   */
  public getValue(): number {
    this.generateSequence();
    return this.sequence[this.x - 1];
  }

  /**
   * Get the full sequence as an array
   * @returns The complete sequence from F(1) to F(x)
   */
  public getSequence(): number[] {
    return this.generateSequence();
  }

  /**
   * Get formatted string representation of the sequence
   * @returns String like "1, 1, 2, 3, 5, 8"
   */
  public getFormattedSequence(): string {
    const seq = this.generateSequence();
    return seq.join(', ');
  }

  /**
   * Get the parameters used for this sequence
   * @returns Object containing x, y, and z values
   */
  public getParameters(): { x: number; y: number; z: number } {
    return {
      x: this.x,
      y: this.y,
      z: this.z
    };
  }

  /**
   * Static method to generate a classic Fibonacci sequence
   * @param x - The position in the sequence
   * @returns Array of numbers representing the classic Fibonacci sequence
   */
  public static classicFibonacci(x: number): number[] {
    const fib = new FibonacciSequence(x);
    return fib.generateSequence();
  }
}
