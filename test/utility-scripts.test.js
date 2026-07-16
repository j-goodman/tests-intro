const { expect } = require('chai')
const {
    reverseArray,
    nthPrime,
    sumArray,
    removeDuplicates,
    countVowels
} = require('../utility-scripts')

describe('Tests for utility functions', () => {
    it('reverseArray returns a new reversed array.', () => {
        expect(reverseArray([1, 2, 3])).to.deep.equal([3, 2, 1])
        expect(reverseArray(["a", "b", "c"])).to.deep.equal(["c", "b", "a"])
        expect(reverseArray([])).to.deep.equal([])
    })

    it('nthPrime returns the nth prime number, and handles an invalid input.', () => {
        expect(nthPrime(1)).to.equal(2)
        expect(nthPrime(4)).to.equal(7)
        expect(nthPrime(-1)).to.equal(null)
    })

    it('sumArray adds all the array values together.', () => {
        expect(sumArray([5, 10, 15])).to.equal(30)
        expect(sumArray([])).to.equal(0)
        expect(sumArray([10.5, -30])).to.equal(-19.5)
    })

    it('removeDuplicates returns a version of the array with duplicates removed.', () => {
        expect(removeDuplicates([1, 2, 2, 2, 3, 3, 4])).to.deep.equal([1, 2, 3, 4])
        expect(removeDuplicates([])).to.deep.equal([])
        expect(removeDuplicates(["a", "b", "c"])).to.deep.equal(["a", "b", "c"])
    })

    it('countVowels returns the number of vowels in a string.', () => {
        expect(countVowels("HELLO world! 123.")).to.equal(3)
        expect(countVowels("rhythm")).to.equal(0)
        expect(countVowels("")).to.equal(0)
    })
})