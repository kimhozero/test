
import './Main.css'

const Main = () => {
  const user =  {
      name : '김호영',
      isLogin: true,
    };
  if (user.isLogin) {
    return (
      <div className="logout">
        <h1>로그인</h1>
      </div>
    )
  }else {
    return (
      <div>
        <h1>로그아웃</h1>
      </div>
    )
  }
  // return (
  //   <>
  //     {user.isLogin ? (<div>로그아웃</div>) : (<div>로그인</div>)}
  //   </>
  // )
}

export default Main