class Book {
  // 1. Declare Properties
  readonly isbn: string;
  public title: string;
  private isBorrowed: boolean;

  constructor(isbn: string, title: string) {
    this.isbn = isbn;
    this.title = title;
    this.isBorrowed = false; 
  }

  
  public borrowBook(): void {
    if (!this.isBorrowed) {
      this.isBorrowed = true;
      console.log(`ยืมหนังสือสำเร็จ "${this.title}"เรียบร้อยแล้ว.`);
    } else {
      console.log(`หนังสือ "${this.title}" ไม่ได้ถูกยืมไป`);
    }
  }

  
  public returnBook(): void {
    if (this.isBorrowed) {
      this.isBorrowed = false;
      console.log(`คืนหนังสือ "${this.title}"เรียบร้อยแล้ว.`);
    } else {
      console.log(`"หนังสือ${this.title}"ไม่ได้ถูกยืม.`);
    }
  }
}

const book1 = new Book("123567", "oop with ts");

book1.borrowBook(); 
book1.borrowBook(); 
book1.returnBook(); 