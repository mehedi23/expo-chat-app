import Container from '@/components/UI/Container';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <Container>
      <Link href="/(auth)/logIn">Go to LogIn</Link>
      <Link href="/(auth)/register">Go to SignUp</Link>
      <Link href="/chat/list">Go to List</Link>
      <Link href="/chat/conversation">Go to Conversation</Link>
    </Container>
  );
}

