import './App.css';
import LeftMenu from './components/LeftMenu';
import Body from './components/Body';
import styles from './components/style.module.css'




function App() {
  return (
    <div id={styles.App}>
      <div id={styles.overlay}></div>

      <LeftMenu />
      <Body />
    </div>
  );
}

export default App;
