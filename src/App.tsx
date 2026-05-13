import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SideNav from './components/SideNav/SideNav';
import Home from './pages/Home';
import ButtonPage from './pages/ButtonPage';
import CardPage from './pages/CardPage';
import InputPage from './pages/InputPage';
import TextareaPage from './pages/TextareaPage';
import SelectPage from './pages/SelectPage';
import TogglePage from './pages/TogglePage';
import CheckboxPage from './pages/CheckboxPage';
import RadioPage from './pages/RadioPage';
import ModalPage from './pages/ModalPage';
import TooltipPage from './pages/TooltipPage';
import BadgePage from './pages/BadgePage';
import AlertPage from './pages/AlertPage';
import ToastPage from './pages/ToastPage';
import SpinnerPage from './pages/SpinnerPage';
import TabsPage from './pages/TabsPage';
import DatePickerPage from './pages/DatePickerPage';
import './App.scss';

export default function App() {
  return (
    <BrowserRouter>
      <SideNav />
      <section className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/button" element={<ButtonPage />} />
          <Route path="/card" element={<CardPage />} />
          <Route path="/input" element={<InputPage />} />
          <Route path="/textarea" element={<TextareaPage />} />
          <Route path="/select" element={<SelectPage />} />
          <Route path="/toggle" element={<TogglePage />} />
          <Route path="/checkbox" element={<CheckboxPage />} />
          <Route path="/radio" element={<RadioPage />} />
          <Route path="/modal" element={<ModalPage />} />
          <Route path="/tooltip" element={<TooltipPage />} />
          <Route path="/badge" element={<BadgePage />} />
          <Route path="/alert" element={<AlertPage />} />
          <Route path="/toast" element={<ToastPage />} />
          <Route path="/spinner" element={<SpinnerPage />} />
          <Route path="/tabs" element={<TabsPage />} />
          <Route path="/date-picker" element={<DatePickerPage />} />
        </Routes>
      </section>
    </BrowserRouter>
  );
}
