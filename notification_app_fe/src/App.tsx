import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

const TopNav = () => {
  const location = useLocation();

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <NotificationsActiveIcon sx={{ mr: 2, color: 'primary.main' }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Campus Connect
        </Typography>
        <Button 
          color="inherit" 
          component={Link} 
          to="/notifications"
          sx={{ 
            mr: 2, 
            fontWeight: location.pathname === '/notifications' ? 'bold' : 'normal',
            borderBottom: location.pathname === '/notifications' ? '2px solid #1976d2' : 'none',
            borderRadius: 0
          }}
        >
          All Notifications
        </Button>
        <Button 
          color="inherit" 
          component={Link} 
          to="/priority"
          sx={{ 
            fontWeight: location.pathname === '/priority' ? 'bold' : 'normal',
            borderBottom: location.pathname === '/priority' ? '2px solid #1976d2' : 'none',
            borderRadius: 0
          }}
        >
          Priority Inbox
        </Button>
      </Toolbar>
    </AppBar>
  );
};

function App() {
  return (
    <Router>
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        <TopNav />
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/notifications" element={<AllNotifications />} />
            <Route path="/priority" element={<PriorityInbox />} />
            <Route path="*" element={<AllNotifications />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  );
}

export default App;
