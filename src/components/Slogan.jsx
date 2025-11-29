export function Slogan() {
  return (
    <div className="slogan">
      <div className="slogan-todo">
        <img
          className="slogan-edit"
          src={`${process.env.PUBLIC_URL}/img/slogan2.png`}
          alt="slogan"
        />
        <div className="icons-slogan">
          <a href="">
            <i class="bi bi-facebook"></i>
          </a>
          <a href="">
            <i class="bi bi-instagram"></i>
          </a>
          <a href="">
            <i class="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
