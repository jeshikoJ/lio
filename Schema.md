# Data Models (Schema)

## 1. Project Item Data Structure
```typescript
interface Project {
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
}
```

## 2. Skill Badges Array
```typescript
type Skill = string;
```

## 3. Experience Details Structure
```typescript
interface JobExperience {
  role: string;
  company: string;
  duration: string;
  bullets: string[];
}
```
