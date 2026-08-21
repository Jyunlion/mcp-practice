export class Member {

    constructor(

        public id: number,

        public name: string,

        public point: number

    ) {}

    addPoint(value: number): void {

        this.point += value;

    }

    deductPoint(value: number): void {

        this.point -= value;

    }

}