class UserAccount {
  
  public username: string;
  private password: string; 

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;
  }

  public changePassword(oldPass: string, newPass: string): boolean {
    if (oldPass === this.password) {
      this.password = newPass;
      console.log("เปลี่ยนรหัสผ่านแล้ว.");
      return true;
    } else {
      console.log("รหัสผ่านเดิมไม่ถูกต้อง.");
      return false;
    }
  }
}

const user = new UserAccount("ko_user", "secret123");
user.changePassword("wrongpass", "newpass456"); 
user.changePassword("secret123", "newpass456");