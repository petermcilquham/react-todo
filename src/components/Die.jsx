export default function Die({ value, isHeld, id, holdDie }) {
  const styles = {
    backgroundColor: isHeld ? '#59E391' : 'white',
  };
  return (
    <>
      <button style={styles} onClick={() => holdDie(id)}>
        {value}
      </button>
    </>
  );
}
