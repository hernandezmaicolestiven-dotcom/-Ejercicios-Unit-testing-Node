const TaskManager = require('../src/taskManager');

describe('TaskManager', () => {
  let manager;

  beforeEach(() => {
    manager = new TaskManager();
  });

  describe('addTask()', () => {
    it('crea una tarea con completed: false', () => {
      const task = manager.addTask('Comprar leche');
      
      expect(task.completed).toBe(false);
      expect(task.title).toBe('Comprar leche');
      expect(task.id).toBeDefined();
      expect(task.createdAt).toBeInstanceOf(Date);
    });

    it('aumenta el total de tareas en 1', () => {
      expect(manager.getAll()).toHaveLength(0);
      
      manager.addTask('Tarea 1');
      expect(manager.getAll()).toHaveLength(1);
      
      manager.addTask('Tarea 2');
      expect(manager.getAll()).toHaveLength(2);
    });

    it('lanza Error si el título está vacío', () => {
      expect(() => manager.addTask('')).toThrow(Error);
      expect(() => manager.addTask('   ')).toThrow('vacío');
    });

    it('asigna IDs únicos e incrementales', () => {
      const task1 = manager.addTask('Tarea 1');
      const task2 = manager.addTask('Tarea 2');
      
      expect(task2.id).toBe(task1.id + 1);
    });
  });

  describe('completeTask()', () => {
    it('marca la tarea como completada', () => {
      const task = manager.addTask('Estudiar Jest');
      
      manager.completeTask(task.id);
      
      expect(task.completed).toBe(true);
    });

    it('no afecta otras tareas', () => {
      const task1 = manager.addTask('Tarea 1');
      const task2 = manager.addTask('Tarea 2');
      
      manager.completeTask(task1.id);
      
      expect(task1.completed).toBe(true);
      expect(task2.completed).toBe(false);
    });

    it('lanza Error si el id no existe', () => {
      expect(() => manager.completeTask(999)).toThrow(Error);
      expect(() => manager.completeTask(999)).toThrow('no encontrada');
    });
  });

  describe('removeTask()', () => {
    it('elimina la tarea correctamente', () => {
      const task = manager.addTask('Tarea a eliminar');
      expect(manager.getAll()).toHaveLength(1);
      
      manager.removeTask(task.id);
      
      expect(manager.getAll()).toHaveLength(0);
    });

    it('lanza Error si el id no existe', () => {
      expect(() => manager.removeTask(999)).toThrow(Error);
      expect(() => manager.removeTask(999)).toThrow('no encontrada');
    });

    it('no afecta otras tareas', () => {
      const task1 = manager.addTask('Tarea 1');
      const task2 = manager.addTask('Tarea 2');
      const task3 = manager.addTask('Tarea 3');
      
      manager.removeTask(task2.id);
      
      const remaining = manager.getAll();
      expect(remaining).toHaveLength(2);
      expect(remaining.find(t => t.id === task1.id)).toBeDefined();
      expect(remaining.find(t => t.id === task3.id)).toBeDefined();
    });
  });

  describe('getPending()', () => {
    it('devuelve solo las tareas pendientes', () => {
      const task1 = manager.addTask('Tarea 1');
      const task2 = manager.addTask('Tarea 2');
      const task3 = manager.addTask('Tarea 3');
      
      manager.completeTask(task2.id);
      
      const pending = manager.getPending();
      expect(pending).toHaveLength(2);
      expect(pending.every(t => !t.completed)).toBe(true);
    });

    it('devuelve array vacío si todas están completadas', () => {
      const task = manager.addTask('Tarea');
      manager.completeTask(task.id);
      
      expect(manager.getPending()).toHaveLength(0);
    });
  });

  describe('getCompleted()', () => {
    it('devuelve solo las tareas completadas', () => {
      const task1 = manager.addTask('Tarea 1');
      const task2 = manager.addTask('Tarea 2');
      const task3 = manager.addTask('Tarea 3');
      
      manager.completeTask(task1.id);
      manager.completeTask(task3.id);
      
      const completed = manager.getCompleted();
      expect(completed).toHaveLength(2);
      expect(completed.every(t => t.completed)).toBe(true);
    });

    it('devuelve array vacío si ninguna está completada', () => {
      manager.addTask('Tarea 1');
      manager.addTask('Tarea 2');
      
      expect(manager.getCompleted()).toHaveLength(0);
    });
  });

  describe('getAll()', () => {
    it('devuelve todas las tareas', () => {
      manager.addTask('Tarea 1');
      manager.addTask('Tarea 2');
      const task3 = manager.addTask('Tarea 3');
      
      manager.completeTask(task3.id);
      
      expect(manager.getAll()).toHaveLength(3);
    });
  });

});
