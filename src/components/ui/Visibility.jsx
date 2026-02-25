export function Visibility({ show, children }){

  return (
    <>
      { !!show && children }
    </>
  )
}